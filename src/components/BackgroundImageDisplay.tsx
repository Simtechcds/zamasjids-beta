
interface BackgroundImageDisplayProps {
  backgroundImage: string;
  imageOpacity: number;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
}

export const BackgroundImageDisplay = ({ 
  backgroundImage, 
  imageOpacity, 
  onDragOver, 
  onDrop 
}: BackgroundImageDisplayProps) => {
  return (
    <div 
      className="absolute inset-0 z-0"
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <div className="absolute inset-0 bg-white/10 z-10"></div>
      <img 
        src={backgroundImage} 
        alt="Zambia landscape"
        className="w-full h-full object-cover object-center transition-opacity duration-500"
        style={{ 
          opacity: imageOpacity / 100,
          imageRendering: 'crisp-edges'
        }}
      />
    </div>
  );
};
