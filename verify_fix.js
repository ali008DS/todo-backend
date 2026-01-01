// Native fetch

async function test() {
    try {
        const response = await fetch('http://localhost:5000/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                text: "Debug Task " + Date.now(),
                dueDate: new Date().toISOString(),
                remindAt: new Date().toISOString()
            })
        });
        const task = await response.json();
        console.log("Created Task:", JSON.stringify(task, null, 2));

        const listRes = await fetch('http://localhost:5000/api/tasks');
        const list = await listRes.json();
        console.log("List First Item:", JSON.stringify(list[0], null, 2));
    } catch (e) {
        console.error(e);
    }
}

test();
