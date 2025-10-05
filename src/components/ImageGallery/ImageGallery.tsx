import type { MouseEventHandler } from 'react';
import type { ImageModel } from '../../models';
import { ImageBlock } from '../../components';

export type ImageGalleryProps = {
  imageList: ImageModel[],
  onDeleteImage: MouseEventHandler<HTMLButtonElement>
}

export function ImageGallery({ imageList, onDeleteImage }: ImageGalleryProps) {
  return (
    <div className="image-gallery">
      {imageList.map(imageItem => (
        <ImageBlock key={imageItem.id} imageItem={imageItem} onDeleteImage={onDeleteImage} />
      ))}        
    </div>
  );
}
