const BASE = 'http://localhost:5000';

async function test() {
  let pass = 0;
  let fail = 0;

  function assert(condition, label) {
    if (condition) {
      console.log(`PASS: ${label}`);
      pass++;
    } else {
      console.log(`FAIL: ${label}`);
      fail++;
    }
  }

  // 1) GET /api/health returns 200
  try {
    const res = await fetch(`${BASE}/api/health`);
    const data = await res.json();
    assert(res.status === 200 && data.status === 'ok', 'GET /api/health returns 200 with status ok');
  } catch (e) {
    console.log(`FAIL: GET /api/health threw error: ${e.message}`);
    fail++;
  }

  // 2) POST /api/incidents with invalid short title returns 400
  try {
    const res = await fetch(`${BASE}/api/incidents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'ab', description: 'Test', service: 'API' })
    });
    const data = await res.json().catch(() => ({}));
    assert(res.status === 400, 'POST /api/incidents with short title (< 3 chars) returns 400');
    assert(data.success === false, 'Error response has success: false');
  } catch (e) {
    console.log(`FAIL: POST short title threw: ${e.message}`);
    fail++;
  }

  // 3) POST /api/incidents with valid data returns 201 and an _id
  let createdId = null;
  try {
    const res = await fetch(`${BASE}/api/incidents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'API Outage', description: 'Service unavailable', service: 'API', severity: 'High', status: 'Open' })
    });
    const data = await res.json();
    assert(res.status === 201, 'POST /api/incidents returns 201');
    assert(!!data._id, 'Response includes _id');
    createdId = data._id;
  } catch (e) {
    console.log(`FAIL: POST valid data threw: ${e.message}`);
    fail++;
  }

  // 4) PATCH /api/incidents/:id updates status to 'In Progress'
  try {
    const createRes = await fetch(`${BASE}/api/incidents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Service Slow', description: 'Latency issues', service: 'Database', severity: 'Medium', status: 'Open' })
    });
    const created = await createRes.json();
    const id = created._id;

    const patchRes = await fetch(`${BASE}/api/incidents/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'In Progress' })
    });
    const patched = await patchRes.json();

    assert(patchRes.status === 200, 'PATCH returns 200');
    assert(patched.status === 'In Progress', 'Status updated to In Progress');
  } catch (e) {
    console.log(`FAIL: PATCH update threw: ${e.message}`);
    fail++;
  }

  // 5) DELETE /api/incidents/:id returns 204 so test data is cleaned up
  try {
    const createRes = await fetch(`${BASE}/api/incidents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Cleanup Test', description: 'Will be deleted', service: 'Auth', severity: 'Low', status: 'Open' })
    });
    const created = await createRes.json();
    const id = created._id;

    const delRes = await fetch(`${BASE}/api/incidents/${id}`, { method: 'DELETE' });
    assert(delRes.status === 204, 'DELETE returns 204');

    // Verify it's gone
    const getRes = await fetch(`${BASE}/api/incidents/${id}`);
    assert(getRes.status === 404, 'Incident no longer exists after DELETE');
  } catch (e) {
    console.log(`FAIL: DELETE threw: ${e.message}`);
    fail++;
  }

  console.log(`\nResults: ${pass} passed, ${fail} failed out of ${pass + fail} tests`);
}

test().catch(e => console.error('Unhandled test error:', e));