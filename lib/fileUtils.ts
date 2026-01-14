// lib/get-project-version.ts
import { readFileSync } from 'fs'
import path from 'path'

export function getProjectVersion() {
    try {
        const pkg = JSON.parse(
            readFileSync(path.join(process.cwd(), 'package.json'), 'utf-8')
        )
        return pkg.version || '0.0.0'
    } catch {
        return 'unknown'
    }
}
