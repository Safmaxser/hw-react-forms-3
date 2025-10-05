import { useState, type ChangeEventHandler, type MouseEventHandler } from 'react';
import { v4 } from 'uuid';
import './ImageManager.css';
import type { ImageModel } from '../../models';
import { ControlImage, ImageGallery  } from '../../components';

export function ImageManager() {
  type TInitialState = {
    imageList: ImageModel[],
    errorMsg: string
  }
  const initialState: TInitialState = {
    imageList: [],
    errorMsg: ''
  };  
  const [state, setState] = useState<TInitialState>(initialState);

  const fileToDataUrl: (file: File) => Promise<string> = file => {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();    
      fileReader.addEventListener('load', (event: ProgressEvent<FileReader>) => {
        const result = event.target?.result;
        if (result && (typeof result === 'string')) {
          resolve(result);          
        } else {
          reject(new Error('Something went wrong!'));
        }        
      });      
      fileReader.addEventListener('error', (event: ProgressEvent<FileReader>) => {
        const error = event.target?.error;
        if (!error) {
          reject(new Error('Something went wrong!'));
        } else {
          reject(error);
        }    
      });      
      fileReader.readAsDataURL(file);
    });
  }

  const onSelectFile: ChangeEventHandler<HTMLInputElement> = async (event) => {
    if (event.target.files) {
      const files: File[] = [...event.target.files];
      const errorFileList: string[] = [];
      const imageListOneShipment: (ImageModel | undefined)[] = await Promise.all(files.map(async file => {
        try {
          const src: string = await fileToDataUrl(file);  
          return {
            id: v4(),
            name: file.name,
            src: src
          }
        } catch {
          errorFileList.push(file.name);
        }  
      }));
      const newImageList: ImageModel[] = [...state.imageList];
      await Promise.all(imageListOneShipment
        .filter(item => item !== undefined)
        .map(imageItem => {
          return new Promise(resolve => {
            const img = new Image();
            img.onload = () => {
              newImageList.push(imageItem);
              resolve('OK');
            };
            img.onerror = async () => {
              errorFileList.push(imageItem.name);
              resolve('NO');
            };
            img.src = imageItem.src;
          });
        })
      ); 
      const errorMsg = errorFileList.length > 0 ? `Error loading the following files:\n[${errorFileList.join(', ')}]` : '';
      setState({
        ...state,
        imageList: newImageList,
        errorMsg: errorMsg
      });      
      if (errorMsg !== '') {
        setTimeout(() => {
          setState({
            ...state,
            imageList: newImageList,
            errorMsg: ''
          });
        }, 3000);
      }
    }
  }

  const onDeleteImage: MouseEventHandler<HTMLButtonElement> = event => {
    const element = event.target as HTMLElement;
    setState({
      ...state,
      imageList: state.imageList.filter(item => item.id !== element.dataset.id)
    });  
  }

  return (
    <div className="image-manager">
      <ControlImage onSelectFile={onSelectFile} errorMsg={state.errorMsg} />
      <ImageGallery onDeleteImage={onDeleteImage} imageList={state.imageList} />
    </div>
  );
}
