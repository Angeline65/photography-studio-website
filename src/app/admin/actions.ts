'use server';

import { revalidatePath } from 'next/cache';

export async function revalidateSite() {
  revalidatePath('/');
  revalidatePath('/about');
  revalidatePath('/portfolio');
  revalidatePath('/services');
  revalidatePath('/testimonials');
  revalidatePath('/contact');
}
