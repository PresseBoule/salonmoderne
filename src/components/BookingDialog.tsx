import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { toast } from 'sonner@2.0.3';

interface BookingDialogProps {
  children: React.ReactNode;
  defaultService?: string;
}

export function BookingDialog({ children, defaultService = '' }: BookingDialogProps) {
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Demande de réservation envoyée !', {
      description: 'Nous vous contacterons sous 24h pour confirmer votre rendez-vous.',
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="bg-[#F5F1E8] border-black max-w-lg p-12 sm:p-16">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-3xl mb-6">RÉSERVER UN RENDEZ-VOUS</DialogTitle>
          <DialogDescription className="text-black/60 leading-relaxed text-base">
            Remplissez ce formulaire et nous vous contacterons pour confirmer votre rendez-vous.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-8 mt-10">
          <div>
            <input
              type="text"
              placeholder="NOM COMPLET"
              required
              className="w-full px-8 py-6 bg-transparent border border-black/20 text-black placeholder:text-black/40 focus:border-black focus:outline-none transition-colors"
            />
          </div>

          <div>
            <input
              type="email"
              placeholder="EMAIL"
              required
              className="w-full px-8 py-6 bg-transparent border border-black/20 text-black placeholder:text-black/40 focus:border-black focus:outline-none transition-colors"
            />
          </div>

          <div>
            <input
              type="tel"
              placeholder="TÉLÉPHONE"
              required
              className="w-full px-8 py-6 bg-transparent border border-black/20 text-black placeholder:text-black/40 focus:border-black focus:outline-none transition-colors"
            />
          </div>

          <div>
            <select
              defaultValue={defaultService}
              required
              className="w-full px-8 py-6 bg-transparent border border-black/20 text-black/60 focus:border-black focus:outline-none transition-colors appearance-none"
            >
              <option value="">SERVICE SOUHAITÉ</option>
              <option value="coupe">Coupe</option>
              <option value="coloration">Coloration</option>
              <option value="soin">Soin</option>
              <option value="styling">Styling</option>
              <option value="essentiel">Forfait Essentiel</option>
              <option value="premium">Forfait Premium</option>
              <option value="luxe">Forfait Luxe</option>
            </select>
          </div>

          <div>
            <input
              type="date"
              placeholder="DATE SOUHAITÉE"
              className="w-full px-8 py-6 bg-transparent border border-black/20 text-black placeholder:text-black/40 focus:border-black focus:outline-none transition-colors"
            />
          </div>

          <div>
            <textarea
              placeholder="MESSAGE (OPTIONNEL)"
              rows={4}
              className="w-full px-8 py-6 bg-transparent border border-black/20 text-black placeholder:text-black/40 focus:border-black focus:outline-none transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full px-12 py-7 bg-black text-[#F5F1E8] text-sm hover:bg-black/80 transition-colors mt-6"
          >
            CONFIRMER LA DEMANDE
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
