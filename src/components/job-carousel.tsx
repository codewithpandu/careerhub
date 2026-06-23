"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import { useState } from "react";
import { Button } from "./ui/button";

export default function JobCarousel() {
  const [imageJob, setImageJob] = useState("web development");
  return (
    <div>
      <Carousel className="w-full max-w-xs mt-8 md:max-w-xl mx-auto">
        <CarouselContent>
          <CarouselItem className="basis-auto">
            <Button
              onClick={() => setImageJob("web development")}
              className={`${imageJob === "web development" ? "bg-my-primary" : ""} hover:bg-my-primary`}
            >
              Web Develpment
            </Button>
          </CarouselItem>
          <CarouselItem className="basis-auto">
            <Button
              onClick={() => setImageJob("ui/ux design")}
              className={`${imageJob === "ui/ux design" ? "bg-my-primary" : ""} hover:bg-my-primary`}
            >
              Ui/UX Design
            </Button>
          </CarouselItem>
          <CarouselItem className="basis-auto">
            <Button
              onClick={() => setImageJob("content creator")}
              className={`${imageJob === "content creator" ? "bg-my-primary" : ""} hover:bg-my-primary`}
            >
              Content Creator
            </Button>
          </CarouselItem>
          <CarouselItem className="basis-auto">
            <Button
              onClick={() => setImageJob("graphic design")}
              className={`${imageJob === "graphic design" ? "bg-my-primary" : ""} hover:bg-my-primary`}
            >
              Graphic Design
            </Button>
          </CarouselItem>
          <CarouselItem className="basis-auto">
            <Button
              onClick={() => setImageJob("it support")}
              className={`${imageJob === "it support" ? "bg-my-primary" : ""} hover:bg-my-primary`}
            >
              IT Support
            </Button>
          </CarouselItem>
          <CarouselItem className="basis-auto">
            <Button
              onClick={() => setImageJob("data analyst")}
              className={`${imageJob === "data analyst" ? "bg-my-primary" : ""} hover:bg-my-primary`}
            >
              Data Analyst
            </Button>
          </CarouselItem>
        </CarouselContent>
      </Carousel>

      <div className="shadow-lg pt-4 px-4 border rounded-2xl md:pt-8 md:px-8">
        {imageJob === "web development" && (
          <Image
            src="/img/web-development.jpg"
            alt="#"
            width={1200}
            height={800}
          />
        )}

        {imageJob === "ui/ux design" && (
          <Image
            src="/img/ui-ux-design.jpg"
            alt="#"
            width={1200}
            height={800}
          />
        )}

        {imageJob === "content creator" && (
          <Image
            src="/img/content-creator.jpg"
            alt="#"
            width={1200}
            height={800}
          />
        )}

        {imageJob === "graphic design" && (
          <Image
            src="/img/graphic-design.jpg"
            alt="#"
            width={1200}
            height={800}
          />
        )}

        {imageJob === "it support" && (
          <Image src="/img/it-support.jpg" alt="#" width={1200} height={800} />
        )}

        {imageJob === "data analyst" && (
          <Image
            src="/img/data-analyst.jpg"
            alt="#"
            width={1200}
            height={800}
          />
        )}
      </div>
    </div>
  );
}
