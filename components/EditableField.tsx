'use client';

import { useState, useRef, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface EditableFieldProps {
  tableName: 'songs' | 'yearly_summaries';
  recordId: string | number;
  idColumnName?: string;
  columnName: string;
  initialValue: string;
  isLiveEditMode?: boolean;
  as?: React.ElementType;
  className?: string;
  multiline?: boolean;
  onSaveLocally?: (newValue: string) => void;
}

export function EditableField({
  tableName,
  recordId,
  idColumnName = 'id',
  columnName,
  initialValue,
  isLiveEditMode = false,
  as: Component = 'span',
  className = '',
  multiline = false,
  onSaveLocally
}: EditableFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialValue);
  const [isSaving, setIsSaving] = useState(false);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      if (inputRef.current instanceof HTMLTextAreaElement) {
        inputRef.current.style.height = 'auto';
        inputRef.current.style.height = inputRef.current.scrollHeight + 'px';
      }
    }
  }, [isEditing]);

  const handleSave = async () => {
    setIsEditing(false);
    if (value === initialValue) return;

    setIsSaving(true);
    try {
      const { error } = await supabase
        .from(tableName)
        .update({ [columnName]: value })
        .eq(idColumnName, recordId);

      if (error) {
        console.error('Save error:', error);
        setValue(initialValue); // revert on error
        alert('Kaydetme hatası: ' + error.message);
      } else {
        if (onSaveLocally) {
          onSaveLocally(value);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !multiline) {
      handleSave();
    } else if (e.key === 'Escape') {
      setValue(initialValue);
      setIsEditing(false);
    }
  };

  if (!isLiveEditMode) {
    return <Component className={className}>{value}</Component>;
  }

  if (isEditing) {
    const inputClasses = `w-full bg-theme-surface border border-theme-accent focus:ring-2 focus:ring-theme-accent outline-none rounded p-2 text-theme-text ${className}`;
    
    return multiline ? (
      <textarea
        ref={inputRef as React.RefObject<HTMLTextAreaElement>}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          e.target.style.height = 'auto';
          e.target.style.height = e.target.scrollHeight + 'px';
        }}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        className={`${inputClasses} resize-none overflow-hidden min-h-[100px]`}
      />
    ) : (
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        className={inputClasses}
      />
    );
  }

  return (
    <Component 
      className={`cursor-pointer hover:ring-2 hover:ring-theme-accent/50 hover:bg-theme-surface rounded px-1 -mx-1 transition-all ${isSaving ? 'opacity-50' : ''} ${className}`}
      onClick={(e: React.MouseEvent) => {
        e.stopPropagation();
        setIsEditing(true);
      }}
      title="Tıklayarak düzenle"
    >
      {value || <span className="opacity-30 italic">Boş...</span>}
    </Component>
  );
}
