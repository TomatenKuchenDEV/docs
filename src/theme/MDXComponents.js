import MDXComponents from "@theme-original/MDXComponents"

export default {
	...MDXComponents,
	Command: props =>
		<p><code>/{props.name}{props.slash ? " " + props.slash : ""}</code></p>
}
