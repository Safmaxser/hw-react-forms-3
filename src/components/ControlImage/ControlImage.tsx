import type { ChangeEventHandler } from 'react';

export type ControlImageProps = {
  onSelectFile: ChangeEventHandler<HTMLInputElement>,
  errorMsg: string
}

export function ControlImage({ onSelectFile, errorMsg }: ControlImageProps) {
  return (
    <div className="control-image">
      <input className="select-file" type="file" multiple onChange={onSelectFile} value=""/>
      <span className="overlap">Click to select</span>
      <span className="notice">{errorMsg}</span>
    </div>
  );
}
