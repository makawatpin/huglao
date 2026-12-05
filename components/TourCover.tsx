import Image from "next/image";
import { duration, imageFor, type Trip } from "@/data/tours";

export default function TourCover({ trip, hero = false, eager = false }: { trip: Trip; hero?: boolean; eager?: boolean }) {
  const Heading = hero ? "h1" : "h3";
  return (
    <figure className="tour-cover" data-cover={trip.slug}>
      <Image src={imageFor(trip.photo)} alt={trip.alt} width={1200} height={900} priority={hero || eager} />
      <figcaption>
        <span>{duration(trip)}</span>
        <Heading>{trip.coverTitle}{hero && <span className="sr-only"> จากเวียงจันทน์ {duration(trip)}</span>}</Heading>
      </figcaption>
    </figure>
  );
}
