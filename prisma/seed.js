const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  await prisma.movie.createMany({
    data: [
      {
        title: "Big Buck Bunny",
        description: "A large and lovable rabbit deals with bullying in this short film.",
        posterUrl: "https://peach.blender.org/wp-content/uploads/title_anouncement.jpg",
        videoUrl: "https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4",
        genre: "Animation",
        releaseDate: new Date("2008-04-10"),
        duration: 10,
        rating: 7.5
      },
      {
        title: "Sintel",
        description: "A young woman searches for her pet dragon in a mysterious world.",
        posterUrl: "https://durian.blender.org/wp-content/uploads/2010/05/sintel_poster-690x1024.jpg",
        videoUrl: "https://media.xiph.org/sintel/sintel-2048-surround.mp4",
        genre: "Fantasy",
        releaseDate: new Date("2010-09-27"),
        duration: 15,
        rating: 7.9
      },
      {
        title: "Tears of Steel",
        description: "A sci-fi short film with robots and humans fighting for survival.",
        posterUrl: "https://mango.blender.org/wp-content/uploads/2012/03/ToS_poster.jpg",
        videoUrl: "https://mango.blender.org/wp-content/tears_of_steel.mp4",
        genre: "Sci-Fi",
        releaseDate: new Date("2012-09-26"),
        duration: 12,
        rating: 7.2
      }
    ],
    skipDuplicates: true
  });

  console.log("Database seeded successfully!");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
