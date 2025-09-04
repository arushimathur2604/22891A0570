export type Stack = 'frontend' | 'backend'
export type Level = 'debug' | 'info' | 'warn' | 'error' | 'fatal'
export type FrontendPkg =
    | 'api' | 'component' | 'hook' | 'page' | 'state' | 'style'
    | 'auth' | 'config' | 'middleware' | 'utils'

export type LogPayload = {
    stack: Stack
    level: Level
    package: FrontendPkg
    message: string
}
