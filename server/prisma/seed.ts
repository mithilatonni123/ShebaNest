import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
const db = new PrismaClient();
const services = [
 ['Home Deep Cleaning','Cleaning','Detailed room, kitchen and bathroom cleaning.',1499,'/images/deep-cleaning.webp'],
 ['Professional Housekeeping','Housekeeping','Reliable scheduled housekeeping for your home.',899,'/images/housekeeping.webp'],
 ['Home Cooking','Cooking','Fresh everyday meals prepared in your kitchen.',1199,'/images/home-cooking.webp'],
 ['Babysitting','Childcare','Book childcare support with careful provider screening.',1299,'/images/babysitting.webp'],
 ['Electrical Repair','Repairs','Switch, fan and lighting repairs by technicians.',599,'/images/electrical.webp'],
 ['Plumbing Service','Repairs','Fix leaks, taps and common household plumbing issues.',699,'/images/plumbing.webp'],
 ['AC Maintenance','Repairs','AC cleaning and basic inspection.',999,'/images/ac-repair.webp'],
 ['Home Painting','Repairs','Refresh interior walls with skilled painters.',1999,'/images/painting.webp'],
 ['Carpentry','Repairs','Furniture assembly and wooden fixtures.',899,'/images/carpentry.webp'],
 ['Gardening','Gardening','Garden care and plant maintenance.',799,'/images/gardening.webp'],
 ['Home Tutoring','Tutoring','In-home academic tutor support.',999,'/images/home-tutor.webp'],
 ['Laundry Service','Laundry','Laundry washing and folding assistance.',499,'/images/laundry.webp'],
 ['Washing Machine Repair','Repairs','Washing machine diagnostics and repairs.',899,'/images/washing-machine.webp'],
 ['Refrigerator Repair','Repairs','Refrigerator diagnostics and repairs.',999,'/images/refrigerator-repair.webp'],
 ['Microwave Repair','Repairs','Microwave inspection and basic repairs.',699,'/images/microwave-repair.webp'],
 ['Driver Service','Transport','Scheduled local driving assistance.',1499,'/images/driver.webp']
] as const;
async function main(){
 for (const [title,category,description,price,imageUrl] of services){
  const existing=await db.service.findFirst({where:{title}});
  if(!existing) await db.service.create({data:{title,category,description,price,imageUrl}});
 }
 console.log('Sample services ready. No admin credentials were created.');
}
main().finally(()=>db.$disconnect());
