import { spawn } from "node:child_process";

async function run(dir) {
	await new Promise((resolve) => {
		const p = spawn("npm", ["start"], {
			cwd: dir,
			shell: true,
		});

		p.stdout.on("data", (data) => {
			const text = data.toString();
			console.log(text);

			if (/server listening on/iu.test(text)) {
				resolve(p);
			}
		});
	});
}

async function batchReq(port) {
	const res = await fetch(`http://localhost:${port}/odata/v4/catalog/$batch`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
		},
		body: JSON.stringify({
			requests: [
				{
					id: "1",
					method: "GET",
					url: "/Books",
					headers: {
						"Content-Type": "application/json",
						Accept: "application/json",
					},
				},
				{
					id: "2",
					method: "GET",
					url: "/Books",
					headers: {
						"Content-Type": "application/json",
						Accept: "application/json",
					},
				},
				{
					id: "3",
					method: "GET",
					url: "/Books",
					headers: {
						"Content-Type": "application/json",
						Accept: "application/json",
					},
				},
				{
					id: "4",
					method: "GET",
					url: "/Books",
					headers: {
						"Content-Type": "application/json",
						Accept: "application/json",
					},
				},
				{
					id: "5",
					method: "GET",
					url: "/Books",
					headers: {
						"Content-Type": "application/json",
						Accept: "application/json",
					},
				},
			],
		}),
	});

	await res.json();
}

await run("sequential_batch", "./sequential_batch");
await run("parallel_batch", "./parallel_batch");

console.time("parallel_batch total time");
await batchReq(4004);
console.timeEnd("parallel_batch total time");

console.time("sequential_batch total time");
await batchReq(4005);
console.timeEnd("sequential_batch total time");

process.exit(0);
