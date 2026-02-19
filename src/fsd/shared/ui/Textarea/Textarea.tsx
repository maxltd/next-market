import { FC, TextareaHTMLAttributes } from 'react';

import s from './Textarea.module.scss';

interface IProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea: FC<IProps> = ({ label, placeholder, className, value, onChange }) => (
  <>
    {label && <label className={s.label}>{label}</label>}

    <div className={s.wrapper}>
      <textarea
        name="textarea"
        placeholder={placeholder}
        id="1"
        value={value}
        className={`${s.main} ${className || ''}`}
        onChange={onChange}
      />
    </div>
  </>
);
