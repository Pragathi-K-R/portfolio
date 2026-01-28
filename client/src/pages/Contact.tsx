import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "MESSAGE_SENT",
      description: "Transmitting data to the mainframe...",
      className: "bg-black border-primary text-primary font-orbitron",
    });
  }

  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-6 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <h1 className="text-5xl md:text-7xl font-orbitron font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white">
          CONTACT_ME
        </h1>
        <p className="text-center text-gray-400 font-space mb-12">
          Ready to start a project? Send a transmission.
        </p>

        <div className="bg-black/40 p-8 rounded-xl border border-white/10 backdrop-blur-md">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-rajdhani uppercase text-secondary">Codename</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your name" {...field} className="bg-black/50 border-white/10 focus:border-secondary focus:ring-secondary/50 font-space" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-rajdhani uppercase text-secondary">Frequency (Email)</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your email" {...field} className="bg-black/50 border-white/10 focus:border-secondary focus:ring-secondary/50 font-space" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-rajdhani uppercase text-secondary">Transmission Content</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Type your message here..." {...field} className="bg-black/50 border-white/10 focus:border-secondary focus:ring-secondary/50 font-space min-h-[150px]" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-secondary text-white font-orbitron font-bold hover:bg-secondary/80 hover:scale-[1.01] transition-all">
                INITIATE_SEND
              </Button>
            </form>
          </Form>
        </div>
      </motion.div>
    </div>
  );
}
