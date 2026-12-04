/**
 * A small serial task queue built with JavaScript private class fields.
 *
 * `#items` and `TaskQueue.#created` are truly private: they are not accessible
 * from outside the class body, unlike a `_items` naming convention.
 */
export class TaskQueue {
  #items = [];
  static #created = 0;

  constructor(name = 'default') {
    this.name = name;
    TaskQueue.#created++;
  }

  static get created() {
    return TaskQueue.#created;
  }

  push(task) {
    if (typeof task !== 'function') {
      throw new TypeError('task must be a function');
    }
    this.#items.push(task);
    return this; // chainable
  }

  get size() {
    return this.#items.length;
  }

  /**
   * Run every queued task serially, in insertion order. The queue is drained
   * before the first task runs, so tasks added during a run wait for the next
   * `runAll()` call and a failing task cannot leave stale work behind.
   *
   * @returns {Promise<any[]>}
   */
  async runAll() {
    const items = this.#items;
    this.#items = [];

    const results = [];
    for (const task of items) {
      results.push(await task());
    }
    return results;
  }
}
