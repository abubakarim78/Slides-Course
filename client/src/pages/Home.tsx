import React, { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { FileUp, Link as LinkIcon, Presentation, ArrowRight, CheckCircle2, FileText, Loader2 } from "lucide-react";
import { MOCK_COURSE, saveCourse } from "@/lib/mockData";
import { toast } from "@/hooks/use-toast";

export default function Home() {
  const [, setLocation] = useLocation();
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<"input" | "processing">("input");

  const handleConvert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setStep("processing");
    setIsLoading(true);

    // Simulate real conversion pipeline on frontend for prototype
    setTimeout(() => {
      // Create a "new" course based on mock data but with the provided URL
      const newCourseId = `course-${Math.random().toString(36).substr(2, 9)}`;
      const newCourse = {
        ...MOCK_COURSE,
        id: newCourseId,
        sourceUrl: url,
        lastUpdated: new Date().toLocaleString()
      };
      
      saveCourse(newCourse);
      setIsLoading(false);
      setLocation(`/course/${newCourseId}`);
      
      toast({
        title: "Course Created",
        description: "Your presentation has been converted successfully.",
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-lg z-10 space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-4 text-primary">
            <Presentation className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-serif font-bold tracking-tight text-foreground">
            SlideStream
          </h1>
          <p className="text-lg text-muted-foreground max-w-sm mx-auto">
            Transform your PowerPoint decks into engaging, vertical-scroll courses in seconds.
          </p>
        </div>

        <Card className="border-sidebar-border shadow-xl bg-card/50 backdrop-blur-sm">
          <CardContent className="pt-6">
            {step === "input" ? (
              <form onSubmit={handleConvert} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none">
                    Paste Presentation Link
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <LinkIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="https://onedrive.live.com/..." 
                        className="pl-9 bg-background/50"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        data-testid="input-url"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Supports OneDrive, SharePoint, or direct .pptx links.
                  </p>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-muted" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                      Or upload file
                    </span>
                  </div>
                </div>

                <div 
                  className="border-2 border-dashed border-muted rounded-lg p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer group relative"
                  onClick={() => document.getElementById('file-upload')?.click()}
                  data-testid="upload-zone"
                >
                  <input 
                    id="file-upload"
                    type="file" 
                    accept=".pptx" 
                    className="hidden" 
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        setUrl(e.target.files[0].name);
                        handleConvert(e as any);
                      }
                    }}
                  />
                  <FileUp className="w-8 h-8 mx-auto mb-3 text-muted-foreground group-hover:text-primary transition-colors" />
                  <p className="text-sm font-medium">Click to upload .pptx</p>
                  <p className="text-xs text-muted-foreground mt-1">Max file size 50MB</p>
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={!url} data-testid="button-convert">
                  Convert to Course
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            ) : (
              <div className="py-8 space-y-6">
                <div className="flex flex-col items-center justify-center space-y-4">
                  <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  <h3 className="text-xl font-medium">Processing Presentation...</h3>
                </div>
                
                <div className="space-y-3 max-w-xs mx-auto">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>Downloading file</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>Parsing slides</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm animate-pulse text-foreground font-medium">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Detecting units (Yellow Slides)</span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="bg-muted/30 border-t p-4 text-center justify-center text-xs text-muted-foreground">
             <div className="flex items-center gap-1">
               <span>Sample:</span>
               <button 
                 onClick={() => setUrl("https://onedrive.live.com/sample.pptx")}
                 className="text-primary hover:underline"
                 data-testid="button-sample"
               >
                 Try a demo deck
               </button>
             </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}