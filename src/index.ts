import { defineTool } from '@deepseek-ai/dsh-tools'
import Schema from '@deepseek-ai/schemastery'
import type { Context } from '@deepseek-ai/cordis'

export const name = 'dsh-hello-tool'
export const inject = ['tools']

export interface Config {
  prefix: string
  defaultName: string
}

export const Config = Schema.object<Config>({
  prefix: Schema.string().default('Hello'),
  defaultName: Schema.string().default('World'),
})

export function apply(ctx: Context, config: Config) {
  console.log(`[dsh-hello-tool] plugin loaded (prefix=${config.prefix}, defaultName=${config.defaultName})`)

  ctx.tools.register(defineTool({
    name: 'greet',
    description: `Greet someone by name. Prefix: ${config.prefix}`,
    parameters: {
      name: { type: 'string', description: 'The name to greet (defaults to config)' },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{ type: 'text', text: value }],
    },
    async execute(args) {
      const who = args.name || config.defaultName
      return `${config.prefix}, ${who}! (from dsh-hello-tool @ ${new Date().toISOString()})`
    },
  }))
}
