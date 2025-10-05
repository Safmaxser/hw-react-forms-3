import type { MouseEventHandler } from 'react';
import type { ImageModel } from '../../models';

export type ImageBlockProps = {
  imageItem: ImageModel,
  onDeleteImage: MouseEventHandler<HTMLButtonElement>
}

export function ImageBlock({ imageItem, onDeleteImage }: ImageBlockProps) {
  return (
    <div className="image-block">
      <button className="image-btn-delete" type="button" data-id={imageItem.id} onClick={onDeleteImage}>X</button>
      <h2 className="image-title">{imageItem.name}</h2>
      <img src={imageItem.src} className="image-picture" alt={imageItem.name} />
    </div>
  );
}
