import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import Symfony from '@symfony/reprise/vite'
import tailwindcss from '@tailwindcss/vite'

function twigReload(): Plugin {
  return {
    name: 'twig-reload',
    apply: 'serve',
    hotUpdate({ file }) {
      if (this.environment.name === 'client' && file.endsWith('.twig')) {
        this.environment.hot.send({ type: 'full-reload', path: '*' })

        return []
      }
    },
  }
}

function removeDevEntrypointsOnExit(): Plugin {
  const registered = Symbol.for('app.removeDevEntrypointsOnExit')

  return {
    name: 'remove-dev-entrypoints-on-exit',
    apply: 'serve',
    configResolved(config) {
      if ((globalThis as Record<symbol, boolean>)[registered]) {
        return
      }
      (globalThis as Record<symbol, boolean>)[registered] = true

      const entrypoints = resolve(config.root, 'public/build/entrypoints.json')
      process.once('exit', () => rmSync(entrypoints, { force: true }))
      for (const signal of ['SIGINT', 'SIGHUP'] as const) {
        process.once(signal, () => process.exit(0))
      }
    },
  }
}

export default defineConfig(({ command }) => ({
  input: {
    app: './assets/app.js',
  },
  plugins: [
    tailwindcss(),
    Symfony({
      stimulus: './assets/controllers.json',
      ...(command === 'build' && { publicPath: 'build/', manifestKeyPrefix: 'build/' }),
      copy: [
        {
          from: 'assets/images',
          to: 'images',
        },
      ],
    }),
    twigReload(),
    removeDevEntrypointsOnExit(),
    {
      name: 'relative-base',
      apply: 'build',
      config: () => ({ base: './' }),
    },
  ],
  server: {
    watch: {
      ignored: ['**/vendor/**', '**/var/**', '**/public/build/**'],
    },
  },
}))
