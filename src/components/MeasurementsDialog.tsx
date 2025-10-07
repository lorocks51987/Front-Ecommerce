import { useState } from 'react';
import { Ruler } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useMeasurements } from '@/hooks/useMeasurements';
import { UserMeasurements } from '@/types/measurements';
import { useToast } from '@/hooks/use-toast';

export const MeasurementsDialog = () => {
  const { measurements, saveMeasurements } = useMeasurements();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<UserMeasurements>(
    measurements || {
      height: 0,
      weight: 0,
      chest: 0,
      waist: 0,
      hips: 0,
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMeasurements(formData);
    setOpen(false);
    toast({
      title: 'Medidas salvas!',
      description: 'Agora você receberá recomendações de tamanho personalizadas.',
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Ruler className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Ruler className="h-5 w-5" />
            Sistema de Medidas Inteligente
          </DialogTitle>
          <DialogDescription>
            Informe suas medidas para receber sugestões de tamanho personalizadas e reduzir trocas.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="height">Altura (cm)</Label>
              <Input
                id="height"
                type="number"
                value={formData.height || ''}
                onChange={(e) =>
                  setFormData({ ...formData, height: Number(e.target.value) })
                }
                placeholder="Ex: 175"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Peso (kg)</Label>
              <Input
                id="weight"
                type="number"
                value={formData.weight || ''}
                onChange={(e) =>
                  setFormData({ ...formData, weight: Number(e.target.value) })
                }
                placeholder="Ex: 70"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="chest">Circunferência do Peito (cm)</Label>
            <Input
              id="chest"
              type="number"
              value={formData.chest || ''}
              onChange={(e) =>
                setFormData({ ...formData, chest: Number(e.target.value) })
              }
              placeholder="Ex: 95"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="waist">Circunferência da Cintura (cm)</Label>
            <Input
              id="waist"
              type="number"
              value={formData.waist || ''}
              onChange={(e) =>
                setFormData({ ...formData, waist: Number(e.target.value) })
              }
              placeholder="Ex: 80"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="hips">Circunferência do Quadril (cm)</Label>
            <Input
              id="hips"
              type="number"
              value={formData.hips || ''}
              onChange={(e) =>
                setFormData({ ...formData, hips: Number(e.target.value) })
              }
              placeholder="Ex: 95"
              required
            />
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Dica:</strong> Meça com uma fita métrica ao redor do corpo na altura indicada. Para melhores resultados, peça ajuda de alguém.
            </p>
          </div>

          <Button type="submit" className="w-full">
            Salvar Medidas
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
