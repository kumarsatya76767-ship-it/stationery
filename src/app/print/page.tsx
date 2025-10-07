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
import { Loader2, UploadCloud, Camera, User, Printer } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


const printSchema = z.object({
  file: z.any().refine(files => files?.length > 0, 'File is required.'),
  copies: z.coerce.number().min(1, 'At least one copy is required.'),
  printType: z.enum(['color', 'bw'], { required_error: 'Please select a print type.' }),
  paperSize: z.enum(['a4', 'letter'], { required_error: 'Please select a paper size.' }),
  doubleSided: z.boolean().default(false),
  instructions: z.string().optional(),
});

const passportSchema = z.object({
    file: z.any().refine(files => files?.length > 0, 'Photo is required.'),
    sets: z.coerce.number().min(1, 'At least one set is required.'),
    instructions: z.string().optional(),
});

export default function PrintAndPhotoPage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const router = useRouter();
  const [printFileName, setPrintFileName] = useState('');
  const [passportFileName, setPassportFileName] = useState('');

  const printImage = PlaceHolderImages.find(p => p.id === 'printing-service');
  const passportImage = PlaceHolderImages.find(p => p.id === 'passport-photo');

  const printForm = useForm<z.infer<typeof printSchema>>({
    resolver: zodResolver(printSchema),
    defaultValues: {
      copies: 1,
      printType: 'bw',
      paperSize: 'a4',
      doubleSided: false,
      instructions: '',
    },
  });

  const passportForm = useForm<z.infer<typeof passportSchema>>({
    resolver: zodResolver(passportSchema),
    defaultValues: {
        sets: 1,
        instructions: '',
    },
  });

  const onPrintSubmit = (values: z.infer<typeof printSchema>) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to place an order.",
        variant: "destructive",
      });
      router.push('/login');
      return;
    }
    
    toast({
      title: 'Order Submitted!',
      description: 'Your print job has been sent. We will contact you shortly.',
    });

    const message = `New Print Order from Sector 73 Stationery Hub!

File: ${printFileName}
Copies: ${values.copies}
Type: ${values.printType === 'color' ? 'Color' : 'Black & White'}
Paper Size: ${values.paperSize.toUpperCase()}
Double Sided: ${values.doubleSided ? 'Yes' : 'No'}
Instructions: ${values.instructions || 'None'}

Customer: ${user.name}
Email: ${user.email}`;

    const whatsappUrl = `https://wa.me/919891106958?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    printForm.reset();
    setPrintFileName('');
  };

  const onPassportSubmit = (values: z.infer<typeof passportSchema>) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to place an order.",
        variant: "destructive",
      });
      router.push('/login');
      return;
    }

    const price = values.sets * 60;
    
    toast({
      title: 'Order Submitted!',
      description: 'Your passport photo order has been sent.',
    });

    const message = `New Passport Photo Order from Sector 73 Stationery Hub!

Photo File: ${passportFileName}
Number of Sets (6 photos each): ${values.sets}
Total Price: ₹${price}
Instructions: ${values.instructions || 'None'}

Customer: ${user.name}
Email: ${user.email}`;

    const whatsappUrl = `https://wa.me/919891106958?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    passportForm.reset();
    setPassportFileName('');
  };

  return (
    <div className="container mx-auto py-12">
        <Tabs defaultValue="print" className="max-w-4xl mx-auto">
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle className="font-headline text-3xl">Our Services</CardTitle>
                        <CardDescription>Order prints or passport photos with ease.</CardDescription>
                    </div>
                    <TabsList>
                        <TabsTrigger value="print">
                            <Printer className="mr-2 h-4 w-4" /> Document Printing
                        </TabsTrigger>
                        <TabsTrigger value="passport">
                            <Camera className="mr-2 h-4 w-4" /> Passport Photos
                        </TabsTrigger>
                    </TabsList>
                </CardHeader>
                <TabsContent value="print">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <CardContent>
                            <Form {...printForm}>
                                <form onSubmit={printForm.handleSubmit(onPrintSubmit)} className="space-y-6">
                                <FormField
                                    control={printForm.control}
                                    name="file"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Document</FormLabel>
                                        <FormControl>
                                        <div className="relative flex items-center justify-center w-full">
                                            <label htmlFor="print-file-upload" className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/50">
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                                                <p className="text-sm text-muted-foreground">
                                                {printFileName ? (
                                                    <span className="font-semibold">{printFileName}</span>
                                                ) : (
                                                    <span className="font-semibold">Click to upload</span>
                                                )}
                                                </p>
                                                <p className="text-xs text-muted-foreground">PDF, DOCX, JPG, etc.</p>
                                            </div>
                                            <Input
                                                id="print-file-upload"
                                                type="file"
                                                className="hidden"
                                                onBlur={field.onBlur}
                                                name={field.name}
                                                ref={field.ref}
                                                onChange={(e) => {
                                                field.onChange(e.target.files);
                                                setPrintFileName(e.target.files?.[0]?.name || '');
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
                                    <FormField control={printForm.control} name="printType" render={({ field }) => (
                                        <FormItem><FormLabel>Print Type</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex pt-2"><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="bw" /></FormControl><FormLabel className="font-normal">B&W</FormLabel></FormItem><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="color" /></FormControl><FormLabel className="font-normal">Color</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={printForm.control} name="paperSize" render={({ field }) => (
                                        <FormItem><FormLabel>Paper Size</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex pt-2"><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="a4" /></FormControl><FormLabel className="font-normal">A4</FormLabel></FormItem><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="letter" /></FormControl><FormLabel className="font-normal">Letter</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                                    )} />
                                </div>
                                <FormField control={printForm.control} name="copies" render={({ field }) => (<FormItem><FormLabel>Number of Copies</FormLabel><FormControl><Input type="number" min="1" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={printForm.control} name="instructions" render={({ field }) => (<FormItem><FormLabel>Special Instructions</FormLabel><FormControl><Textarea placeholder="e.g., Staple on top left..." {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={printForm.control} name="doubleSided" render={({ field }) => (<FormItem className="flex flex-row items-center space-x-3 space-y-0 pt-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><FormLabel>Print on both sides (Duplex)</FormLabel></FormItem>)} />
                                <Button type="submit" disabled={printForm.formState.isSubmitting} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">{printForm.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Submit Print Order</Button>
                                </form>
                            </Form>
                            </CardContent>
                        </div>
                        <div className="hidden md:block p-6">
                           {printImage && ( <div className="relative w-full h-full rounded-lg overflow-hidden aspect-square"><Image src={printImage.imageUrl} alt={printImage.description} fill data-ai-hint={printImage.imageHint} className="object-cover"/></div>)}
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="passport">
                     <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <CardContent>
                                <div className="bg-primary/10 border-l-4 border-primary text-primary-foreground p-4 rounded-md mb-6">
                                    <h3 className="font-bold">6 Photos for ₹60</h3>
                                    <p className="text-sm">Get a set of 6 professionally printed passport-size photos.</p>
                                </div>
                                <Form {...passportForm}>
                                    <form onSubmit={passportForm.handleSubmit(onPassportSubmit)} className="space-y-6">
                                    <FormField
                                        control={passportForm.control}
                                        name="file"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Your Photo</FormLabel>
                                            <FormControl>
                                            <div className="relative flex items-center justify-center w-full">
                                                <label htmlFor="passport-file-upload" className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/50">
                                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                    <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                                                    <p className="text-sm text-muted-foreground">
                                                    {passportFileName ? (
                                                        <span className="font-semibold">{passportFileName}</span>
                                                    ) : (
                                                        <span className="font-semibold">Click to upload headshot</span>
                                                    )}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">Clear, front-facing photo</p>
                                                </div>
                                                <Input
                                                    id="passport-file-upload"
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onBlur={field.onBlur}
                                                    name={field.name}
                                                    ref={field.ref}
                                                    onChange={(e) => {
                                                    field.onChange(e.target.files);
                                                    setPassportFileName(e.target.files?.[0]?.name || '');
                                                    }}
                                                />
                                                </label>
                                            </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={passportForm.control}
                                        name="sets"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Number of Sets (6 photos per set)</FormLabel>
                                            <FormControl><Input type="number" min="1" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={passportForm.control}
                                        name="instructions"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Special Instructions</FormLabel>
                                            <FormControl><Textarea placeholder="e.g., Specific background color..." {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                    <Button type="submit" disabled={passportForm.formState.isSubmitting} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                        {passportForm.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Submit Passport Photo Order
                                    </Button>
                                    </form>
                                </Form>
                            </CardContent>
                        </div>
                        <div className="hidden md:block p-6">
                           {passportImage && ( <div className="relative w-full h-full rounded-lg overflow-hidden aspect-square"><Image src={passportImage.imageUrl} alt={passportImage.description} fill data-ai-hint={passportImage.imageHint} className="object-cover"/></div>)}
                        </div>
                    </div>
                </TabsContent>
            </Card>
        </Tabs>
    </div>
  );
}
