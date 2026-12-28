import {
  NoopLogger,
  type Logger,
  type LogField,
  type MessageContext
} from "@gorundebug/tsservicelib/runtime";

/** Keeps the errors that the tested code reports. */
export class RecordingLogger extends NoopLogger implements Logger {
  public readonly errors: Error[] = [];

  public override error(
    _context: MessageContext,
    _message: string,
    ...fields: readonly LogField[]
  ): void {
    for (const field of fields) {
      if (field.type === "error") this.errors.push(field.value);
    }
  }
}
