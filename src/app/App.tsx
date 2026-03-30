import { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Calendar, Clock, Scissors, Star, MapPin, Phone, Mail,
  Award, Check, MessageCircle, ChevronRight, Sparkles
} from 'lucide-react';

export default function App() {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.8]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      name: 'Corte Clássico',
      price: 'R$ 45',
      duration: '30 min',
      icon: Scissors,
      description: 'Corte tradicional com acabamento impecável'
    },
    {
      name: 'Corte + Barba',
      price: 'R$ 70',
      duration: '50 min',
      icon: Star,
      description: 'Combo completo para o visual perfeito'
    },
    {
      name: 'Barba & Bigode',
      price: 'R$ 35',
      duration: '25 min',
      icon: Scissors,
      description: 'Tratamento e design de barba profissional'
    },
    {
      name: 'Corte Premium',
      price: 'R$ 80',
      duration: '45 min',
      icon: Award,
      description: 'Corte exclusivo com produtos premium'
    },
  ];

  const features = [
    {
      title: 'Tradição & Modernidade',
      description: 'Combinamos técnicas clássicas de barbearia com as tendências mais modernas do mercado.',
      image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxiYXJiZXJzaG9wfGVufDF8fHx8MTc3NDg4MDkyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      benefits: ['Barbeiros experientes', 'Técnicas atualizadas', 'Atendimento personalizado']
    },
    {
      title: 'Produtos Premium',
      description: 'Utilizamos apenas produtos de alta qualidade, importados e nacionais das melhores marcas.',
      image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxiYXJiZXJzaG9wfGVufDF8fHx8MTc3NDg4MDkyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      benefits: ['Produtos importados', 'Fragrâncias exclusivas', 'Tratamentos especiais']
    },
    {
      title: 'Ambiente Exclusivo',
      description: 'Um espaço pensado para proporcionar conforto, estilo e uma experiência inesquecível.',
      image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wfGVufDF8fHx8MTc3NDg4MDkyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      benefits: ['Design sofisticado', 'Conforto premium', 'Música ambiente']
    }
  ];

  const testimonials = [
    {
      name: 'Ricardo Almeida',
      text: 'Melhor barbearia que já frequentei! Profissionais excelentes e ambiente incrível.',
      rating: 5
    },
    {
      name: 'Paulo Santos',
      text: 'Atendimento nota 10, sempre saio satisfeito. Recomendo demais!',
      rating: 5
    },
    {
      name: 'Marcos Lima',
      text: 'Qualidade impecável, desde o atendimento até o resultado final. Vale cada centavo!',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 overflow-x-hidden">
      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/5511987654321"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-3 md:p-4 shadow-2xl transition-all duration-300 hover:scale-110"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle className="w-6 h-6 md:w-8 md:h-8" />
      </motion.a>

      {/* Hero Section with Parallax */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0"
          style={{ opacity, scale }}
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wfGVufDF8fHx8MTc3NDg4MDkyN3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Barbershop interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-zinc-950"></div>
        </motion.div>

        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(217,119,6,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(217,119,6,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

        <div className="relative z-10 text-center px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="mb-6 md:mb-8 inline-block"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
            >
              <Scissors className="w-16 h-16 md:w-24 md:h-24 text-amber-500 mx-auto" strokeWidth={1.5} />
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold text-white mb-4 md:mb-6 tracking-tight leading-tight">
              Barbearia <span className="text-amber-500 inline-block">Elite</span>
            </h1>

            <p className="text-lg md:text-2xl lg:text-3xl text-zinc-300 mb-2 md:mb-4 font-light">
              Tradição, estilo e elegância em cada corte
            </p>

            <p className="text-base md:text-lg text-zinc-400 mb-8 md:mb-12 max-w-2xl mx-auto px-4">
              Mais de 15 anos transformando visual e elevando a autoestima dos nossos clientes
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center px-4">
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-black text-base md:text-lg px-8 md:px-10 py-6 md:py-7 shadow-2xl group w-full sm:w-auto"
              >
                <Calendar className="mr-2 h-5 w-5 md:h-6 md:w-6 group-hover:scale-110 transition-transform" />
                Agendar Horário
                <ChevronRight className="ml-2 h-4 w-4 md:h-5 md:w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500/10 text-base md:text-lg px-8 md:px-10 py-6 md:py-7 w-full sm:w-auto"
              >
                <MessageCircle className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                WhatsApp
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-amber-500 rounded-full flex justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-amber-500 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </header>

      {/* Features with Image and Text Side by Side */}
      {features.map((feature, index) => (
        <section
          key={index}
          className={`py-16 md:py-24 px-4 ${index % 2 === 0 ? 'bg-zinc-950' : 'bg-zinc-900'}`}
        >
          <div className="max-w-7xl mx-auto">
            <div className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${index % 2 === 1 ? 'md:grid-flow-dense' : ''}`}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={index % 2 === 1 ? 'md:col-start-2' : ''}
              >
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                    <ImageWithFallback
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}
              >
                <div className="space-y-4 md:space-y-6">
                  <div className="inline-flex items-center gap-2 bg-amber-500/10 px-3 py-1.5 md:px-4 md:py-2 rounded-full">
                    <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-amber-500" />
                    <span className="text-amber-500 font-semibold text-sm md:text-base">Diferenciais</span>
                  </div>

                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                    {feature.title}
                  </h2>

                  <p className="text-lg md:text-xl text-zinc-400 leading-relaxed">
                    {feature.description}
                  </p>

                  <ul className="space-y-3 md:space-y-4">
                    {feature.benefits.map((benefit, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3 text-zinc-300"
                      >
                        <div className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 bg-amber-500 rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 md:w-4 md:h-4 text-black" />
                        </div>
                        <span className="text-base md:text-lg">{benefit}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Services Section */}
      <section className="py-16 md:py-24 px-4 bg-black relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(217,119,6,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(217,119,6,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-amber-500/10 px-3 py-1.5 md:px-4 md:py-2 rounded-full mb-4 md:mb-6">
              <Star className="w-3 h-3 md:w-4 md:h-4 text-amber-500" />
              <span className="text-amber-500 font-semibold text-sm md:text-base">Nossos Serviços</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
              Serviços Premium
            </h2>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto px-4">
              Oferecemos uma gama completa de serviços para cuidar do seu visual
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gradient-to-b from-zinc-900 to-zinc-800 border-zinc-700 hover:border-amber-500 transition-all duration-500 group h-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:to-amber-500/10 transition-all duration-500"></div>

                  <CardContent className="p-6 md:p-8 relative z-10">
                    <div className="mb-4 md:mb-6 inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-amber-500/10 rounded-full group-hover:bg-amber-500/20 group-hover:scale-110 transition-all duration-300">
                      <service.icon className="w-6 h-6 md:w-8 md:h-8 text-amber-500" />
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">{service.name}</h3>

                    <p className="text-zinc-400 text-sm md:text-base mb-4 min-h-[3rem]">{service.description}</p>

                    <div className="flex items-center gap-2 text-zinc-400 text-sm md:text-base mb-4 md:mb-6 pb-4 md:pb-6 border-b border-zinc-700">
                      <Clock className="w-3 h-3 md:w-4 md:h-4" />
                      <span>{service.duration}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-2xl md:text-3xl font-bold text-amber-500">{service.price}</p>
                      <Button
                        size="sm"
                        className="bg-amber-500 hover:bg-amber-600 text-black group-hover:scale-105 transition-transform text-sm"
                      >
                        Agendar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 px-4 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-amber-500/10 px-3 py-1.5 md:px-4 md:py-2 rounded-full mb-4 md:mb-6">
              <Star className="w-3 h-3 md:w-4 md:h-4 text-amber-500" />
              <span className="text-amber-500 font-semibold text-sm md:text-base">Depoimentos</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
              O Que Dizem Nossos Clientes
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="bg-zinc-800 border-zinc-700 h-full hover:border-amber-500 transition-all duration-300">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex gap-1 mb-3 md:mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    <p className="text-zinc-300 text-base md:text-lg mb-4 md:mb-6 italic">"{testimonial.text}"</p>
                    <p className="text-white font-semibold">{testimonial.name}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
              Nossa Galeria
            </h2>
            <p className="text-lg md:text-xl text-zinc-400">
              Confira alguns dos nossos trabalhos
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
            {[
              'https://images.unsplash.com/photo-1647140655214-e4a2d914971f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxiYXJiZXJzaG9wfGVufDF8fHx8MTc3NDg4MDkyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
              'https://images.unsplash.com/photo-1621645582931-d1d3e6564943?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxiYXJiZXJzaG9wfGVufDF8fHx8MTc3NDg4MDkyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
              'https://images.unsplash.com/photo-1592647420148-bfcc177e2117?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxiYXJiZXJzaG9wfGVufDF8fHx8MTc3NDg4MDkyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
              'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxiYXJiZXJzaG9wfGVufDF8fHx8MTc3NDg4MDkyN3ww&ixlib=rb-4.1.0&q=80&w=1080'
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative aspect-square overflow-hidden group rounded-lg"
              >
                <ImageWithFallback
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 md:pb-8">
                  <Button className="bg-amber-500 hover:bg-amber-600 text-black text-sm md:text-base">
                    Ver Mais
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-amber-500 to-amber-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDAsMCwwLDAuMSkiLz48L2c+PC9zdmc+')] opacity-20"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4 md:mb-6 px-4">
              Pronto para Transformar Seu Visual?
            </h2>
            <p className="text-lg md:text-xl text-black/80 mb-8 md:mb-10 max-w-2xl mx-auto px-4">
              Agende agora seu horário e experimente o melhor em cuidados masculinos
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4">
              <Button
                size="lg"
                className="bg-black hover:bg-zinc-900 text-white text-base md:text-lg px-8 md:px-10 py-6 md:py-7 shadow-2xl w-full sm:w-auto"
              >
                <Calendar className="mr-2 h-5 w-5 md:h-6 md:w-6" />
                Agendar Agora
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-black text-black hover:bg-black/10 text-base md:text-lg px-8 md:px-10 py-6 md:py-7 w-full sm:w-auto"
              >
                <Phone className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                Ligar Agora
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 px-4 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6">
                Visite-nos
              </h2>
              <p className="text-lg md:text-xl text-zinc-400 mb-8 md:mb-10">
                Estamos localizados no coração da cidade, prontos para atendê-lo
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-amber-500/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2">Endereço</h3>
                    <p className="text-zinc-400 text-sm md:text-base">Rua da Elegância, 123<br />Centro, São Paulo - SP<br />CEP: 01234-567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-amber-500/10 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 md:w-6 md:h-6 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2">Telefone</h3>
                    <p className="text-zinc-400 text-sm md:text-base">(11) 98765-4321</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-amber-500/10 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 md:w-6 md:h-6 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2">Horário</h3>
                    <p className="text-zinc-400 text-sm md:text-base">
                      Segunda a Sexta: 9h às 20h<br />
                      Sábado: 9h às 18h<br />
                      Domingo: Fechado
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-lg overflow-hidden"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wfGVufDF8fHx8MTc3NDg4MDkyN3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Barbershop location"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 md:py-12 px-4 bg-black border-t border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Scissors className="w-6 h-6 md:w-8 md:h-8 text-amber-500" />
                <span className="text-xl md:text-2xl font-bold text-white">Barbearia Elite</span>
              </div>
              <p className="text-zinc-400 text-sm md:text-base">
                Tradição e excelência em cuidados masculinos desde 2011
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-3 md:mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-zinc-400 text-sm md:text-base">
                <li><a href="#servicos" className="hover:text-amber-500 transition-colors">Serviços</a></li>
                <li><a href="#sobre" className="hover:text-amber-500 transition-colors">Sobre Nós</a></li>
                <li><a href="#galeria" className="hover:text-amber-500 transition-colors">Galeria</a></li>
                <li><a href="#contato" className="hover:text-amber-500 transition-colors">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-3 md:mb-4">Redes Sociais</h4>
              <p className="text-zinc-400 mb-4 text-sm md:text-base">
                Siga-nos nas redes sociais para novidades e promoções
              </p>
              <div className="flex gap-3">
                {['Instagram', 'Facebook', 'WhatsApp'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 bg-zinc-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors"
                  >
                    <span className="sr-only">{social}</span>
                    <div className="w-5 h-5 bg-white rounded-full"></div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-6 md:pt-8 text-center">
            <p className="text-zinc-500 text-sm md:text-base">
              © 2026 Barbearia Elite. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
