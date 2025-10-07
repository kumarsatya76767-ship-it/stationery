"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Loader2, UploadCloud } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const printSchema = z.object({
  file: z.any().refine(files => files?.length > 0, 'File is required.'),
  copies: z.coerce.number().min(1, 'At least one copy is required.'),
  printType: z.enum(['color', 'bw'], { required_error: 'Please select a print type.' }),
  paperSize: z.enum(['a4', 'letter'], { required_error: 'Please select a paper size.' }),
  doubleSided: z.boolean().default(false),
  instructions: z.string().optional(),
});

export default function PrintPage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const router = useRouter();
  const [fileName, setFileName] = useState('');
  const printImage = PlaceHolderImages.find(p => p.id === 'printing-service');

  const form = useForm<z.infer<typeof printSchema>>({
    resolver: zodResolver(printSchema),
    defaultValues: {
      copies: 1,
      printType: 'bw',
      paperSize: 'a4',
      doubleSided: false,
      instructions: '',
    },
  });

  const onSubmit = (values: z.infer<typeof printSchema>) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to place a print order.",
        variant: "destructive",
      });
      router.push('/login');
      return;
    }
    
    console.log(values);
    toast({
      title: 'Order Submitted!',
      description: 'Your print job has been sent. We will contact you shortly.',
    });

    const message = `New Print Order from Sector 73 Stationery Hub!

File: ${fileName}
Copies: ${values.copies}
Type: ${values.printType === 'color' ? 'Color' : 'Black & White'}
Paper Size: ${values.paperSize.toUpperCase()}
Double Sided: ${values.doubleSided ? 'Yes' : 'No'}
Instructions: ${values.instructions || 'None'}

Customer: ${user.name}
Email: ${user.email}`;

    const whatsappUrl = `https://wa.me/919891106958?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    form.reset();
    setFileName('');
  };

  return (
    <div className="container mx-auto py-12">
      <Card className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
            <div>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Order a Print</CardTitle>
                    <CardDescription>Upload your document and specify your printing needs.</CardDescription>
                </CardHeader>
                <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="file"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Document</FormLabel>
                            <FormControl>
                            <div className="relative flex items-center justify-center w-full">
                                <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/50">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                                    <p className="text-sm text-muted-foreground">
                                    {fileName ? (
                                        <span className="font-semibold">{fileName}</span>
                                    ) : (
                                        <span className="font-semibold">Click to upload</span>
                                    )}
                                    </p>
                                    <p className="text-xs text-muted-foreground">PDF, DOCX, JPG, etc.</p>
                                </div>
                                <Input
                                    id="file-upload"
                                    type="file"
                                    className="hidden"
                                    onBlur={field.onBlur}
                                    name={field.name}
                                    ref={field.ref}
                                    onChange={(e) => {
                                    field.onChange(e.target.files);
                                    setFileName(e.target.files?.[0]?.name || '');
                                    }}
                                />
                                </label>
                            </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    
                    <div className="grid grid-cols-2 gap-6">
                        <FormField
                        control={form.control}
                        name="printType"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Print Type</FormLabel>
                            <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex pt-2">
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <FormControl><RadioGroupItem value="bw" /></FormControl>
                                        <FormLabel className="font-normal">B&W</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <FormControl><RadioGroupItem value="color" /></FormControl>
                                        <FormLabel className="font-normal">Color</FormLabel>
                                    </FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="paperSize"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Paper Size</FormLabel>
                            <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex pt-2">
                                <FormItem className="flex items-center space-x-2 space-y-0">
                                    <FormControl><RadioGroupItem value="a4" /></FormControl>
                                    <FormLabel className="font-normal">A4</FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-2 space-y-0">
                                    <FormControl><RadioGroupItem value="letter" /></FormControl>
                                    <FormLabel className="font-normal">Letter</FormLabel>
                                </FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>

                    <FormField
                        control={form.control}
                        name="copies"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Number of Copies</FormLabel>
                            <FormControl><Input type="number" min="1" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="instructions"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Special Instructions</FormLabel>
                            <FormControl><Textarea placeholder="e.g., Staple on top left..." {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="doubleSided"
                        render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0 pt-2">
                            <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                            <FormLabel>Print on both sides (Duplex)</FormLabel>
                        </FormItem>
                        )}
                    />

                    <Button type="submit" disabled={form.formState.isSubmitting} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                        {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Submit Order
                    </Button>
                    </form>
                </Form>
                </CardContent>
            </div>
            <div className="hidden md:block p-6">
                {printImage && (
                    <div className="relative w-full h-full rounded-lg overflow-hidden aspect-square">
                        <Image 
                            src={printImage.imageUrl}
                            alt={printImage.description}
                            fill
                            data-ai-hint={printImage.imageHint}
                            className="object-cover"
                        />
                    </div>
                )}
            </div>
        </div>
      </Card>
    </div>
  );
}
