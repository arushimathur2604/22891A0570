import type { LogPayload } from './types';
export declare function Log(stack: LogPayload['stack'], level: LogPayload['level'], pkg: LogPayload['package'], message: string): Promise<{
    ok: boolean;
    logID?: string;
    error?: string;
}>;
