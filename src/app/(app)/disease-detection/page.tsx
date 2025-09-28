'use client';

import { useState, useRef, useEffect, useTransition } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLanguage } from '@/context/language-context';
import { Camera, Loader2, ScanLine, Sparkles, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { handleLeafDiagnosis } from './actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function DiseaseDetectionPage() {
  const { translations } = useLanguage();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const [image, setImage] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState<any | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
        setDiagnosis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
        setDiagnosis(null);
      };
      reader.readAsDataURL(file);
    }
  };
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
        }
      };
      getCameraPermission();
    }
  }, []);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0, videoRef.current.videoWidth, videoRef.current.videoHeight);
        const dataUri = canvasRef.current.toDataURL('image/jpeg');
        setImage(dataUri);
        setDiagnosis(null);
      }
    }
  };
  
  const handleDetect = () => {
    if (!image) {
      toast({
        variant: 'destructive',
        title: translations.toast.error,
        description: translations.diseaseDetection.toast.noImage,
      });
      return;
    }

    startTransition(async () => {
      setDiagnosis(null);
      const result = await handleLeafDiagnosis({ imageDataUri: image });
      if (result.success) {
        setDiagnosis(result.data);
      } else {
        toast({
          variant: 'destructive',
          title: translations.toast.error,
          description: result.error || translations.diseaseDetection.toast.detectionError,
        });
      }
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          {translations.diseaseDetection.title}
        </h1>
        <p className="text-muted-foreground">
          {translations.diseaseDetection.description}
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{translations.diseaseDetection.input.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="upload">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="upload">{translations.diseaseDetection.input.uploadTab}</TabsTrigger>
                <TabsTrigger value="camera">{translations.diseaseDetection.input.cameraTab}</TabsTrigger>
              </TabsList>
              <TabsContent value="upload" className="pt-4">
                <label
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted"
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground text-center">
                      <span className="font-semibold">{translations.diseaseDetection.input.uploadLabel}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">{translations.diseaseDetection.input.uploadHint}</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </label>
              </TabsContent>
              <TabsContent value="camera" className="pt-4">
                <div className="space-y-4">
                    <div className="relative w-full aspect-video rounded-md overflow-hidden bg-muted flex items-center justify-center">
                       <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                       {!hasCameraPermission && (
                         <div className="absolute inset-0 flex items-center justify-center p-4">
                            <Alert variant="destructive">
                                <AlertTitle>{translations.diseaseDetection.input.cameraAccessRequired}</AlertTitle>
                                <AlertDescription>
                                {translations.diseaseDetection.input.cameraAccessDescription}
                                </AlertDescription>
                            </Alert>
                         </div>
                       )}
                    </div>
                  <Button onClick={handleCapture} disabled={!hasCameraPermission || isPending} className="w-full gap-2">
                    <Camera />
                    {isPending ? translations.diseaseDetection.input.capturing : translations.diseaseDetection.input.capture}
                  </Button>
                </div>
                <canvas ref={canvasRef} className="hidden" />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        
        <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>{translations.diseaseDetection.preview.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center">
                {image ? (
                  <Image src={image} alt="Leaf preview" width={400} height={300} className="rounded-md object-contain max-h-[250px]" />
                ) : (
                  <div className="h-[250px] w-full bg-muted rounded-md flex items-center justify-center text-muted-foreground">
                    <ScanLine className="h-16 w-16" />
                  </div>
                )}
              </CardContent>
            </Card>

             <Button onClick={handleDetect} disabled={isPending || !image} size="lg" className="w-full">
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isPending ? translations.diseaseDetection.results.detecting : translations.diseaseDetection.results.button}
              </Button>
        </div>
      </div>
      
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sparkles /> {translations.diseaseDetection.results.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="min-h-[200px]">
            {isPending && (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}
            {diagnosis && (
              <div className="prose prose-sm max-w-none text-card-foreground space-y-4">
                <div>
                  <h3 className="font-semibold">Health Status</h3>
                  <p>{diagnosis.isHealthy ? 'The leaf appears to be healthy.' : 'The leaf shows signs of disease.'}</p>
                </div>
                <div>
                  <h3 className="font-semibold">Disease</h3>
                  <p>{diagnosis.disease}</p>
                </div>
                <div>
                  <h3 className="font-semibold">Description</h3>
                  <p>{diagnosis.description}</p>
                </div>
                <div>
                  <h3 className="font-semibold">Treatment</h3>
                  <p>{diagnosis.treatment}</p>
                </div>
              </div>
            )}
            {!isPending && !diagnosis && (
              <div className="flex items-center justify-center h-full text-center text-muted-foreground">
                <p>{translations.diseaseDetection.results.placeholder}</p>
              </div>
            )}
          </CardContent>
        </Card>
    </div>
  );
}
