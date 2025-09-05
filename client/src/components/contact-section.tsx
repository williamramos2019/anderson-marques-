import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactSchema } from "@shared/schema";
import type { InsertContact } from "@shared/schema";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export default function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      return await apiRequest<{message: string; contact: any}>("/api/contact", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      toast({
        title: "Mensagem enviada com sucesso!",
        description: "Entraremos em contato em breve.",
      });
      form.reset();
      setIsSubmitting(false);
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao enviar mensagem",
        description: error.message || "Tente novamente mais tarde.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    },
  });

  const onSubmit = (data: InsertContact) => {
    setIsSubmitting(true);
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      details: ["(11) 4002-8922", "(11) 99999-9999"]
    },
    {
      icon: Mail,
      title: "E-mail",
      details: ["contato@a1engenharia.com.br", "orcamento@a1engenharia.com.br"]
    },
    {
      icon: MapPin,
      title: "Endereço",
      details: ["Rua da Engenharia, 1234", "São Paulo - SP, 01234-567"]
    },
    {
      icon: Clock,
      title: "Horário de Atendimento",
      details: ["Segunda à Sexta: 8h às 18h", "Sábado: 8h às 12h"]
    }
  ];

  return (
    <section id="contato" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="contact-title">
            Pronto Para Melhorar a Segurança da Sua Empresa?
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto" data-testid="contact-subtitle">
            Entre em contato conosco e descubra como podemos proteger seus colaboradores e otimizar seus processos industriais.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8" data-testid="contact-form-title">
              Fale Conosco
            </h3>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                    Nome Completo
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Seu nome completo"
                    {...form.register("name")}
                    className="w-full"
                    data-testid="input-name"
                  />
                  {form.formState.errors.name && (
                    <p className="text-destructive text-sm mt-1" data-testid="error-name">
                      {form.formState.errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-2">
                    Telefone
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(11) 99999-9999"
                    {...form.register("phone")}
                    className="w-full"
                    data-testid="input-phone"
                  />
                  {form.formState.errors.phone && (
                    <p className="text-destructive text-sm mt-1" data-testid="error-phone">
                      {form.formState.errors.phone.message}
                    </p>
                  )}
                </div>
              </div>
              
              <div>
                <Label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                  E-mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  {...form.register("email")}
                  className="w-full"
                  data-testid="input-email"
                />
                {form.formState.errors.email && (
                  <p className="text-destructive text-sm mt-1" data-testid="error-email">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="company" className="block text-sm font-medium text-gray-900 mb-2">
                  Empresa
                </Label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Nome da sua empresa"
                  {...form.register("company")}
                  className="w-full"
                  data-testid="input-company"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
                  Mensagem
                </Label>
                <Textarea
                  id="message"
                  rows={4}
                  placeholder="Descreva seu projeto ou necessidade..."
                  {...form.register("message")}
                  className="w-full"
                  data-testid="input-message"
                />
                {form.formState.errors.message && (
                  <p className="text-destructive text-sm mt-1" data-testid="error-message">
                    {form.formState.errors.message.message}
                  </p>
                )}
              </div>
              
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors shadow-lg"
                data-testid="contact-submit-button"
              >
                <Send className="mr-2 w-5 h-5" />
                {isSubmitting ? "Enviando..." : "Solicitar Orçamento"}
              </Button>
            </form>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8" data-testid="contact-info-title">
              Informações de Contato
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={index} className="flex items-start space-x-4" data-testid={`contact-info-${index}`}>
                    <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid={`contact-info-title-${index}`}>
                        {info.title}
                      </h4>
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-600" data-testid={`contact-info-detail-${index}-${detailIndex}`}>
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
              alt="Consultoria profissional com equipe de engenharia" 
              className="rounded-xl shadow-lg w-full h-auto mt-8"
              data-testid="contact-consultation-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
