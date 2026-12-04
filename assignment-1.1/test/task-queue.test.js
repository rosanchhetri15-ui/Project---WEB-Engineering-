import { test } from 'node:test';
import assert from 'node:assert/strict';

import { TaskQueue } from '../src/task-queue.js';

test('TaskQueue runs tasks in insertion order and empties afterwards', async () => {
  const queue = new TaskQueue('order');

  queue.push(async () => {
    await new Promise((resolve) => setTimeout(resolve, 15));
    return 'first';
  });
  queue.push(async () => 'second');
  queue.push(async () => 'third');

  assert.equal(queue.size, 3);
  assert.equal(queue.name, 'order');

  assert.deepEqual(await queue.runAll(), ['first', 'second', 'third']);
  assert.equal(queue.size, 0);
});

test('push is chainable', () => {
  const queue = new TaskQueue();
  assert.equal(queue.push(async () => 1), queue);
  assert.equal(queue.size, 1);
});

test('TaskQueue counts instances with a static private field', () => {
  const before = TaskQueue.created;
  new TaskQueue('a');
  new TaskQueue('b');
  assert.equal(TaskQueue.created, before + 2);
});

test('a failed task still leaves the queue drained', async () => {
  const queue = new TaskQueue();
  queue.push(async () => {
    throw new Error('boom');
  });

  await assert.rejects(queue.runAll(), /boom/);
  assert.equal(queue.size, 0);
});

test('tasks added during a run wait for the next runAll', async () => {
  const queue = new TaskQueue();

  queue.push(async () => {
    queue.push(async () => 'late');
    return 'early';
  });

  assert.deepEqual(await queue.runAll(), ['early']);
  assert.equal(queue.size, 1);
  assert.deepEqual(await queue.runAll(), ['late']);
  assert.equal(queue.size, 0);
});
