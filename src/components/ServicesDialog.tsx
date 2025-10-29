import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';

interface ServicesDialogProps {
  children: React.ReactNode;
}

const allServices = [
  {
    category: 'COUPES',
    items: [
      { name: 'Coupe Femme', price: '65€', description: 'Coupe personnalisée avec consultation' },
      { name: 'Coupe Homme', price: '45€', description: 'Coupe moderne et tendance' },
      { name: 'Coupe Enfant', price: '30€', description: 'Pour les moins de 12 ans' },
      { name: 'Brushing', price: '35€', description: 'Mise en forme et volume' },
    ],
  },
  {
    category: 'COLORATIONS',
    items: [
      { name: 'Coloration Complète', price: '95€', description: 'Couleur uniforme sur toute la chevelure' },
      { name: 'Balayage', price: '120€', description: 'Technique naturelle de mèches' },
      { name: 'Ombré', price: '110€', description: 'Dégradé de couleur tendance' },
      { name: 'Mèches', price: '85€', description: 'Éclaircissement par mèches' },
      { name: 'Patine', price: '40€', description: 'Soin de couleur pour raviver' },
    ],
  },
  {
    category: 'SOINS',
    items: [
      { name: 'Soin Profond', price: '45€', description: 'Nutrition intense pour cheveux abîmés' },
      { name: 'Soin Botox', price: '85€', description: 'Restructuration capillaire' },
      { name: 'Lissage Brésilien', price: '180€', description: 'Lissage longue durée' },
      { name: 'Soin Keratine', price: '120€', description: 'Réparation en profondeur' },
    ],
  },
  {
    category: 'STYLING',
    items: [
      { name: 'Coiffure Mariage', price: '150€', description: 'Essai + jour J' },
      { name: 'Coiffure Soirée', price: '85€', description: 'Pour vos événements spéciaux' },
      { name: 'Tresse/Natte', price: '50€', description: 'Techniques variées' },
      { name: 'Chignon', price: '60€', description: 'Élégant et raffiné' },
    ],
  },
];

export function ServicesDialog({ children }: ServicesDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="bg-[#F5F1E8] border-black max-w-2xl max-h-[85vh] p-12 sm:p-16">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-3xl mb-6">TOUS NOS SERVICES</DialogTitle>
          <DialogDescription className="text-black/60 leading-relaxed text-base">
            Découvrez l'ensemble de nos prestations professionnelles
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[500px] pr-8">
          <div className="space-y-16 mt-10">
            {allServices.map((category, i) => (
              <div key={i}>
                <h3 className="text-xl mb-8 pb-5 border-b border-black/10">
                  {category.category}
                </h3>
                <div className="space-y-8">
                  {category.items.map((item, j) => (
                    <div key={j} className="flex justify-between items-start gap-10">
                      <div className="flex-1">
                        <h4 className="text-base mb-3">{item.name}</h4>
                        <p className="text-sm text-black/60 leading-relaxed">{item.description}</p>
                      </div>
                      <div className="text-lg flex-shrink-0 pl-4">{item.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="mt-10 pt-10 border-t border-black/10">
          <p className="text-xs text-black/60 text-center leading-relaxed px-6">
            Les tarifs peuvent varier selon la longueur des cheveux et les produits utilisés
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
