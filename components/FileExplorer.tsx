import React, { useState } from 'react';
import { FileNode } from '../types';
import { Folder, FileText, ChevronRight, ChevronDown, FileCode, FileJson, FileType } from 'lucide-react';

interface FileExplorerProps {
  files: FileNode[];
  onSelect: (file: FileNode) => void;
  selectedFile: FileNode | null;
}

// Helper to pick icon based on file extension/name
const getFileIcon = (name: string) => {
    if (name.endsWith('.tsx') || name.endsWith('.ts')) return <FileCode size={14} className="text-blue-400" />;
    if (name.endsWith('.json') || name.endsWith('.jsonl')) return <FileJson size={14} className="text-yellow-400" />;
    if (name.endsWith('.yml')) return <FileType size={14} className="text-purple-400" />;
    if (name.endsWith('.md')) return <FileText size={14} className="text-slate-300" />;
    return <FileText size={14} className="text-slate-500" />;
}

const FileItem: React.FC<{ 
  node: FileNode; 
  depth: number; 
  onSelect: (f: FileNode) => void; 
  selectedFile: FileNode | null; 
}> = ({ node, depth, onSelect, selectedFile }) => {
  const [isOpen, setIsOpen] = useState(depth < 1); // Auto open root folders
  const selected = selectedFile === node;

  const handleClick = () => {
    if (node.type === 'folder') {
      setIsOpen(!isOpen);
    } else {
      onSelect(node);
    }
  };

  return (
    <div>
      <div 
        onClick={handleClick}
        className={`flex items-center gap-1.5 py-1 px-2 cursor-pointer transition-all border-l-2 ${
            selected 
            ? 'bg-blue-500/10 border-blue-500 text-blue-100' 
            : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'
        }`}
        style={{ paddingLeft: `${depth * 12 + 12}px` }}
      >
        <span className="opacity-70">
            {node.type === 'folder' && (
            isOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />
            )}
        </span>
        
        {node.type === 'folder' ? (
          <Folder size={14} className={isOpen ? "text-slate-200" : "text-slate-500"} fill={isOpen ? "currentColor" : "none"} />
        ) : (
          getFileIcon(node.name)
        )}
        
        <span className={`text-xs font-medium truncate ${selected ? 'text-blue-100' : ''}`}>
            {node.name}
        </span>
      </div>
      {node.type === 'folder' && isOpen && node.children && (
        <div className="ml-px border-l border-white/5">
          {node.children.map((child, idx) => (
            <FileItem 
              key={idx} 
              node={child} 
              depth={depth + 1} 
              onSelect={onSelect}
              selectedFile={selectedFile} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const FileExplorer: React.FC<FileExplorerProps> = ({ files, onSelect, selectedFile }) => {
  return (
    <div className="w-64 border-r border-white/5 bg-slate-900/50 backdrop-blur-xl flex flex-col h-full">
      <div className="p-3 border-b border-white/5">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Explorer</span>
      </div>
      <div className="py-2 flex-1 overflow-y-auto">
        {files.map((file, idx) => (
          <FileItem key={idx} node={file} depth={0} onSelect={onSelect} selectedFile={selectedFile} />
        ))}
      </div>
    </div>
  );
};