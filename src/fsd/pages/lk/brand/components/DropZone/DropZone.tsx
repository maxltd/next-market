import { FC, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';

import { IFile } from '@/fsd/entities/files/model/types';
import { CloseIcon } from '@/fsd/shared/assets/icons/CloseIcon';
import { FileIcon } from '@/fsd/shared/assets/icons/FileIcon';
import { PaperClipIcon } from '@/fsd/shared/assets/icons/PaperClipIcon';

import s from './DropZone.module.scss';

type TFile = IFile | File;

interface IProps {
  label?: string;
  maxFiles?: number;
  uploadedFiles?: IFile[];
  onChange?: (files: TFile[]) => void;
}

const formatFileSize = (sizeInBytes: number): string => {
  if (sizeInBytes < 1024) {
    return sizeInBytes.toFixed(1) + ' Б';
  }

  if (sizeInBytes < 1024 * 1024) {
    const sizeInKB = sizeInBytes / 1024;
    return sizeInKB.toFixed(1) + ' КБ';
  }

  const sizeInMB = sizeInBytes / (1024 * 1024);
  return sizeInMB.toFixed(1) + ' МБ';
};

export const DropZone: FC<IProps> = ({ label, maxFiles, uploadedFiles = [], onChange }) => {
  const [allFiles, setAllFiles] = useState<TFile[]>(() => [...uploadedFiles]);

  const { getRootProps, getInputProps } = useDropzone({
    maxFiles,
    disabled: !!maxFiles && allFiles.length >= maxFiles,
    onDrop: (acceptedFiles) => {
      const newFiles = [...allFiles, ...acceptedFiles];

      if (!maxFiles || newFiles.length <= maxFiles) {
        setAllFiles(newFiles);

        if (onChange) {
          onChange(newFiles);
        }
      }
    }
  });

  const handleDeleteFile = (fileToDelete: TFile) => {
    const newFiles = allFiles.filter((file) => {
      if ('id' in fileToDelete && 'id' in file && fileToDelete.id === file.id) {
        return false;
      }

      if (!('id' in fileToDelete) && !('id' in file) && fileToDelete === file) {
        return false;
      }

      return true;
    });

    setAllFiles(newFiles);

    if (onChange) {
      onChange(newFiles);
    }
  };

  const firstFile = allFiles.length > 0 ? allFiles[0] : null;

  useEffect(() => {
    setAllFiles([...uploadedFiles]);
  }, [uploadedFiles]);

  return (
    <section>
      <label className={s.label}>{label}</label>

      <div {...getRootProps({ className: s.dropZone })}>
        <input {...getInputProps()} multiple={maxFiles !== 1} />

        {firstFile ? (
          <div className={s.filePlaceholder}>
            <FileIcon className={s.fileIcon} />

            <p>{'original_name' in firstFile ? firstFile.original_name : firstFile.name}</p>

            <p className={s.size}>{formatFileSize(firstFile.size ?? 0)}</p>
          </div>
        ) : (
          <div className={s.placeholder}>
            <PaperClipIcon />

            <p>
              Прикрепить файл <span>(Не более 10 Мбайт)</span>
            </p>
          </div>
        )}
      </div>

      <aside>
        <ul>
          {allFiles.map((file, index) => (
            <li className={s.files} key={`${file.name}:${index}`}>
              <FileIcon className={s.fileIcon} />
              {'original_name' in file ? file.original_name : file.name}
              <span>{formatFileSize(file.size ?? 0)}</span>
              <CloseIcon className={s.closeIcon} onClick={() => handleDeleteFile(file)} />
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
};
