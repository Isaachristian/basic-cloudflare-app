// @ts-check

/** @satisfies {ExportedHandler<Env>} */
const worker = {
	async fetch(request) {
		return new Response("Hello, world! It's me.")
	}
}

export default worker
