// @ts-check

/** @satisfies {ExportedHandler<Env>} */
const worker = {
	async fetch(request) {
		return new Response("Hello, world! It's me again.")
	}
}

export default worker
