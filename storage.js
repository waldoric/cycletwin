// Speicherung im Browser (IndexedDB). Ersetzt die Funktionen, die vorher das Artefakt bereitgestellt hat.
(() => {
  const urls = {};
  const open = new Promise((ok, no) => {
    const r = indexedDB.open("cycletwin", 1);
    r.onupgradeneeded = () => ["bike", "entries", "photos"].forEach(n => r.result.createObjectStore(n));
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
  const run = async (store, mode, fn) => {
    const t = (await open).transaction(store, mode), req = fn(t.objectStore(store));
    return new Promise((ok, no) => {
      t.oncomplete = () => ok(req.result);
      t.onerror = t.onabort = () => no(t.error);
    });
  };
  const all = async store => {
    const [keys, values] = await Promise.all([
      run(store, "readonly", s => s.getAllKeys()),
      run(store, "readonly", s => s.getAll())
    ]);
    return keys.map((k, i) => [k, values[i]]);
  };
  const db = {
    // Alles oder nichts: [Pfad, Wert], null löscht. Bricht ein Schritt ab, bleibt der alte Stand.
    batch: async ops => {
      const t = (await open).transaction(["bike", "entries"], "readwrite");
      const end = new Promise((ok, no) => {
        t.oncomplete = () => ok();
        t.onerror = t.onabort = () => no(t.error);
      });
      try {
        for (const [path, v] of ops) {
          const [store, id] = path.split("/"), s = t.objectStore(store);
          if (v === null) s.delete(id); else s.put(JSON.parse(JSON.stringify(v)), id);
        }
      } catch (e) { t.abort(); }
      return end;
    },
    collection: name => ({
      onSnapshot: (next, fail) => {
        all(name).then(rows => next({ docs: rows.map(([id, v]) => ({ id, data: () => v })) }), fail);
      }
    }),
    doc: path => {
      const [store, id] = path.split("/");
      return {
        set: v => run(store, "readwrite", s => s.put(JSON.parse(JSON.stringify(v)), id)),
        delete: () => run(store, "readwrite", s => s.delete(id))
      };
    }
  };
  const assets = {
    upload: async blob => {
      const id = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      // Als ArrayBuffer gespeichert, weil ältere Safari-Versionen mit Blobs Probleme haben.
      const data = await blob.arrayBuffer();
      await run("photos", "readwrite", s => s.put({ data, type: blob.type }, id));
      urls[id] = URL.createObjectURL(blob);
      return { id };
    },
    delete: async id => {
      await run("photos", "readwrite", s => s.delete(id));
      if (urls[id]) URL.revokeObjectURL(urls[id]);
      delete urls[id];
    }
  };
  const downloads = {
    save: async ({ filename, data }) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([data], { type: "application/json" }));
      a.download = filename;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    }
  };
  const ready = all("photos").then(rows => rows.forEach(([id, p]) => {
    urls[id] = URL.createObjectURL(new Blob([p.data], { type: p.type }));
  }));
  window.photoUrl = id => urls[id] || "";
  window.claude = {
    use: async name => {
      await ready;
      return { db, assets, downloads }[name] || null;
    }
  };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
})();
