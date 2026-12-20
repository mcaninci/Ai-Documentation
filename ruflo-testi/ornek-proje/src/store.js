var sayac = 0;
export class Store {
  constructor() { this.tasks = new Map(); }
  add(owner, baslik) {
    var id = String(++sayac);
    var t = { id, owner, baslik, durum: 'acik' };
    this.tasks.set(id, t);
    return t;
  }
  list() { return [...this.tasks.values()]; }
  get(id) { return this.tasks.get(id); }
  remove(id) { return this.tasks.delete(id); }
}
