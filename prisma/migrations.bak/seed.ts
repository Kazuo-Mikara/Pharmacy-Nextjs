import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.medicine.createMany({
    data: [
      {
        brandName: 'Saniomez',
        packingSize: '10’s x 10 Capsules',
        price: 7500,
        bonus: '10+2/30+4/50+14',
        expiryDate: 'Aug-24',
        indication: 'Saniomez ကို အောက်ဖော်ပြပါ ကုသမှုများတွင် အသုံးပြုပါတယ်။',
        manufacturer: 'V. S. International Pvt. Ltd.',
        country: 'India',
        imageName: 'Medicine Category455.jpg',
        quantity: 9,
        category: 'Gastrointestinal System',
      },
      {
        brandName: 'Topiclav-625',
        packingSize: '2’s x 10 tablets',
        price: 13000,
        bonus: '10+2',
        expiryDate: '-',
        indication: 'TOPICLAV သည် ခံနိုင်ရည်ရှိသော သက်ရှိကြောင့် အောက်ပါဘက်တီးရီးယားပိုးမွှားများကို ကုသရန်အတွက် ညွှန်ပြထားသည်။',
        manufacturer: 'SPARSH BIO-TECH PVT.LTD',
        country: 'India',
        imageName: 'Medicine Category1.jpg',
        quantity: 88,
        category: 'Anti-infective',
      },
      // Add more items here...
    ],
    skipDuplicates: true,
  });

  console.log('✅ Medicine data seeded successfully!');
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());