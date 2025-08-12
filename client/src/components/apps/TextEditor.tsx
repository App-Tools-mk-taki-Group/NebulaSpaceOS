import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Save, FileText, Type, Hash } from "lucide-react";

interface UserFile {
  id: string;
  filename: string;
  content: string;
  mimeType: string;
  size: string;
  createdAt: string;
}

export default function TextEditor() {
  const [content, setContent] = useState('');
  const [filename, setFilename] = useState('untitled.txt');
  const [fontSize, setFontSize] = useState('14');
  const [currentFileId, setCurrentFileId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const { data: files } = useQuery({
    queryKey: ['/api/files'],
    queryFn: async () => {
      const response = await fetch('/api/files');
      return response.json() as Promise<UserFile[]>;
    }
  });

  const saveMutation = useMutation({
    mutationFn: async (data: { filename: string; content: string }) => {
      const fileData = {
        filename: data.filename,
        content: data.content,
        mimeType: 'text/plain',
        size: new Blob([data.content]).size.toString()
      };
      const response = await apiRequest('POST', '/api/files', fileData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/files'] });
    }
  });

  const handleSave = () => {
    saveMutation.mutate({ filename, content });
  };

  const openFile = (file: UserFile) => {
    setContent(file.content);
    setFilename(file.filename);
    setCurrentFileId(file.id);
  };

  const newFile = () => {
    setContent('');
    setFilename('untitled.txt');
    setCurrentFileId(null);
  };

  const getCharCount = () => content.length;
  const getLineCount = () => content.split('\n').length;
  const getWordCount = () => content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <div className="text-editor-app h-full flex flex-col text-white">
      <div className="editor-toolbar bg-cosmic-800 bg-opacity-50 p-2 rounded-lg mb-4 flex flex-wrap items-center gap-2">
        <button
          onClick={newFile}
          className="px-3 py-1 bg-cosmic-600 hover:bg-cosmic-500 rounded text-white text-sm flex items-center"
          data-testid="button-new-file"
        >
          <FileText className="w-3 h-3 mr-1" />
          New
        </button>
        <button
          onClick={handleSave}
          disabled={saveMutation.isPending}
          className="px-3 py-1 bg-cosmic-600 hover:bg-cosmic-500 disabled:bg-gray-600 rounded text-white text-sm flex items-center"
          data-testid="button-save-file"
        >
          <Save className="w-3 h-3 mr-1" />
          {saveMutation.isPending ? 'Saving...' : 'Save'}
        </button>
        
        <div className="border-l border-cosmic-600 h-6 mx-2" />
        
        <div className="flex items-center space-x-2">
          <Type className="w-4 h-4" />
          <select
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
            className="px-2 py-1 bg-cosmic-700 rounded text-white text-sm"
            data-testid="select-font-size"
          >
            <option value="12">12px</option>
            <option value="14">14px</option>
            <option value="16">16px</option>
            <option value="18">18px</option>
            <option value="20">20px</option>
            <option value="24">24px</option>
          </select>
        </div>

        <div className="border-l border-cosmic-600 h-6 mx-2" />

        <input
          type="text"
          value={filename}
          onChange={(e) => setFilename(e.target.value)}
          className="px-2 py-1 bg-cosmic-700 rounded text-white text-sm min-w-0"
          placeholder="filename.txt"
          data-testid="input-filename"
        />
      </div>

      <div className="flex flex-1 gap-4">
        {/* File List */}
        <div className="w-1/4 bg-cosmic-800 bg-opacity-30 rounded-lg p-3">
          <h4 className="font-medium mb-3 flex items-center">
            <FileText className="w-4 h-4 mr-2" />
            Files
          </h4>
          <div className="space-y-1">
            {files?.map((file) => (
              <button
                key={file.id}
                onClick={() => openFile(file)}
                className={`w-full text-left p-2 rounded text-sm transition-colors ${
                  currentFileId === file.id
                    ? 'bg-cosmic-600 text-white'
                    : 'hover:bg-cosmic-700 text-cosmic-100'
                }`}
                data-testid={`file-${file.id}`}
              >
                {file.filename}
              </button>
            ))}
          </div>
        </div>

        {/* Editor */}
        <div className="flex-1 flex flex-col">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="flex-1 w-full p-4 bg-cosmic-800 bg-opacity-30 text-white rounded-lg border border-cosmic-600 font-mono resize-none"
            placeholder="Start typing..."
            style={{ fontSize: fontSize + 'px' }}
            data-testid="textarea-content"
          />

          <div className="editor-status bg-cosmic-800 bg-opacity-50 p-2 rounded-lg mt-4 text-sm text-cosmic-300 flex justify-between">
            <div className="flex space-x-4">
              <span data-testid="char-count">Characters: {getCharCount()}</span>
              <span data-testid="word-count">Words: {getWordCount()}</span>
              <span data-testid="line-count">Lines: {getLineCount()}</span>
            </div>
            {currentFileId && (
              <span className="text-green-400">File loaded</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
