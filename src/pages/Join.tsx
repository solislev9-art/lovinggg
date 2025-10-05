import { Navigation } from "@/components/Navigation";
import { ScanLines } from "@/components/ScanLines";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Terminal, Send, Users, Award, Zap } from "lucide-react";

const Join = () => {
  return (
    <div className="min-h-screen bg-background">
      <ScanLines />
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center animate-fade-in">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30 font-mono text-xs">
              <Terminal className="h-3 w-3 mr-1" />
              RECRUITMENT ACTIVE
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-mono mb-4">
              <span className="text-primary" style={{ textShadow: 'var(--text-glow)' }}>
                JOIN
              </span>
              <span className="text-accent"> THE TEAM</span>
            </h1>
            <p className="text-muted-foreground font-mono text-sm max-w-2xl mx-auto">
              Become part of an elite scanlation group. We value quality, dedication, and passion for manga.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 animate-fade-in">
            <Card className="border-primary/30 bg-card p-6 text-center">
              <Users className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-mono font-bold text-sm mb-2">Elite Community</h3>
              <p className="text-xs font-mono text-muted-foreground">Join talented creators worldwide</p>
            </Card>
            <Card className="border-primary/30 bg-card p-6 text-center">
              <Award className="h-8 w-8 text-accent mx-auto mb-3" />
              <h3 className="font-mono font-bold text-sm mb-2">Recognition</h3>
              <p className="text-xs font-mono text-muted-foreground">Build your portfolio & reputation</p>
            </Card>
            <Card className="border-primary/30 bg-card p-6 text-center">
              <Zap className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-mono font-bold text-sm mb-2">Tech Stack</h3>
              <p className="text-xs font-mono text-muted-foreground">Work with cutting-edge tools</p>
            </Card>
          </div>

          {/* Application Form */}
          <Card className="border-primary/30 bg-card p-8 animate-fade-in">
            <h2 className="text-2xl font-bold font-mono text-primary mb-6">
              APPLICATION FORM
            </h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase text-muted-foreground">Full Name *</Label>
                  <Input 
                    placeholder="ENTER NAME" 
                    className="bg-secondary border-primary/30 font-mono text-sm focus:border-primary focus:shadow-glow"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase text-muted-foreground">Email *</Label>
                  <Input 
                    type="email"
                    placeholder="EMAIL@DOMAIN.COM" 
                    className="bg-secondary border-primary/30 font-mono text-sm focus:border-primary focus:shadow-glow"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase text-muted-foreground">Discord Username *</Label>
                  <Input 
                    placeholder="USERNAME#0000" 
                    className="bg-secondary border-primary/30 font-mono text-sm focus:border-primary focus:shadow-glow"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase text-muted-foreground">Position *</Label>
                  <Select>
                    <SelectTrigger className="bg-secondary border-primary/30 font-mono text-sm focus:border-primary focus:ring-primary">
                      <SelectValue placeholder="SELECT ROLE" />
                    </SelectTrigger>
                    <SelectContent className="bg-secondary border-primary/30 font-mono">
                      <SelectItem value="translator">Translator</SelectItem>
                      <SelectItem value="cleaner">Cleaner</SelectItem>
                      <SelectItem value="typesetter">Typesetter</SelectItem>
                      <SelectItem value="editor">Editor</SelectItem>
                      <SelectItem value="qc">Quality Checker</SelectItem>
                      <SelectItem value="proofreader">Proofreader</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase text-muted-foreground">Experience Level *</Label>
                <Select>
                  <SelectTrigger className="bg-secondary border-primary/30 font-mono text-sm focus:border-primary focus:ring-primary">
                    <SelectValue placeholder="SELECT LEVEL" />
                  </SelectTrigger>
                  <SelectContent className="bg-secondary border-primary/30 font-mono">
                    <SelectItem value="beginner">Beginner (0-6 months)</SelectItem>
                    <SelectItem value="intermediate">Intermediate (6-12 months)</SelectItem>
                    <SelectItem value="advanced">Advanced (1-2 years)</SelectItem>
                    <SelectItem value="expert">Expert (2+ years)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase text-muted-foreground">Portfolio / Previous Work</Label>
                <Input 
                  placeholder="LINK TO YOUR WORK" 
                  className="bg-secondary border-primary/30 font-mono text-sm focus:border-primary focus:shadow-glow"
                />
              </div>

              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase text-muted-foreground">Why do you want to join? *</Label>
                <Textarea 
                  placeholder="TELL US ABOUT YOUR MOTIVATION AND SKILLS..." 
                  rows={6}
                  className="bg-secondary border-primary/30 font-mono text-sm focus:border-primary focus:shadow-glow resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase text-muted-foreground">Availability (hours/week) *</Label>
                <Input 
                  type="number"
                  placeholder="10" 
                  className="bg-secondary border-primary/30 font-mono text-sm focus:border-primary focus:shadow-glow"
                />
              </div>

              <Button 
                type="submit"
                size="lg" 
                className="w-full bg-primary hover:bg-primary-glow text-primary-foreground font-mono shadow-glow"
              >
                <Send className="mr-2 h-5 w-5" />
                SUBMIT APPLICATION
              </Button>
            </form>

            <p className="text-xs font-mono text-muted-foreground text-center mt-6">
              * Required fields. We'll review your application within 48 hours.
            </p>
          </Card>

          {/* Requirements */}
          <Card className="border-primary/30 bg-card p-8 mt-8 animate-fade-in">
            <h3 className="text-xl font-bold font-mono text-primary mb-4">REQUIREMENTS</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-mono text-sm font-bold text-accent mb-2">For Translators:</h4>
                <ul className="space-y-2 text-xs font-mono text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Native/fluent in source language</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Excellent English writing skills</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Understanding of manga context</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-sm font-bold text-accent mb-2">For Cleaners:</h4>
                <ul className="space-y-2 text-xs font-mono text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Photoshop/GIMP proficiency</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Attention to detail</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Image editing experience</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-sm font-bold text-accent mb-2">For Typesetters:</h4>
                <ul className="space-y-2 text-xs font-mono text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Typography knowledge</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Software proficiency</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Creative layout skills</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-sm font-bold text-accent mb-2">General:</h4>
                <ul className="space-y-2 text-xs font-mono text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Reliable & committed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Team player mentality</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">›</span>
                    <span>Discord for communication</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Join;
