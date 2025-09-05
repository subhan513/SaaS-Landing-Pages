
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const AppPreview = () => {
  const screenshots = [
    {
      title: "Dashboard",
      description: "Get an overview of all your tasks and projects",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=600&fit=crop"
    },
    {
      title: "Task Management",
      description: "Create and organize tasks with ease",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=300&h=600&fit=crop"
    },
    {
      title: "Analytics",
      description: "Track your productivity with detailed insights",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=600&fit=crop"
    },
    {
      title: "Team Collaboration",
      description: "Work together with your team seamlessly",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&h=600&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            See TaskFlow in
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> action</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our intuitive interface designed for maximum productivity.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Carousel className="w-full">
            <CarouselContent>
              {screenshots.map((screenshot, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="aspect-[9/16] bg-gray-900 rounded-3xl p-2 mb-6">
                        <div 
                          className="w-full h-full rounded-2xl bg-cover bg-center"
                          style={{ backgroundImage: `url(${screenshot.image})` }}
                        ></div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {screenshot.title}
                      </h3>
                      <p className="text-gray-600">
                        {screenshot.description}
                      </p>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default AppPreview;
