'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ShareEnergyDialog } from "./share-energy-dialog";

const initialNeighbors = [
  { id: '2', name: 'Alex Johnson', email: 'alex@example.com', generated: 5.5, consumed: 3.0 },
  { id: '3', name: 'Maria Garcia', email: 'maria@example.com', generated: 2.1, consumed: 3.3 },
  { id: '4', name: 'Chen Wei', email: 'chen@example.com', generated: 4.2, consumed: 3.4 },
  { id: '5', name: 'Fatima Al-Fassi', email: 'fatima@example.com', generated: 1.8, consumed: 2.3 },
];

type Neighbor = {
  id: string;
  name: string;
  email: string;
  generated: number;
  consumed: number;
};

export default function NeighborListCard() {
  const [neighbors, setNeighbors] = useState<Neighbor[]>(initialNeighbors);
  const [selectedNeighbor, setSelectedNeighbor] = useState<Neighbor | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setNeighbors(currentNeighbors =>
        currentNeighbors.map(neighbor => ({
          ...neighbor,
          generated: neighbor.generated + Math.random() * 0.2,
          consumed: neighbor.consumed + Math.random() * 0.15,
        }))
      );
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const getNeighborWithBalance = (neighbor: Neighbor) => {
    const balance = neighbor.generated - neighbor.consumed;
    const status = balance >= 0 ? 'Surplus' : 'Deficit';
    return { ...neighbor, balance, status };
  };

  return (
    <>
      <Card className="md:col-span-2 lg:col-span-3 xl:col-span-2">
        <CardHeader>
          <CardTitle>Neighbors in Your Grid</CardTitle>
          <CardDescription>Share your surplus energy with those in need.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Neighbor</TableHead>
                <TableHead className="text-right">Generated</TableHead>
                <TableHead className="text-right">Consumed</TableHead>
                <TableHead className="text-right">Net Balance</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {neighbors.map((neighbor) => {
                const neighborWithBalance = getNeighborWithBalance(neighbor);
                return (
                  <TableRow key={neighbor.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={`https://avatar.vercel.sh/${neighbor.email}.png`} />
                          <AvatarFallback>{neighbor.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{neighbor.name}</p>
                          <p className="text-xs text-muted-foreground">{neighbor.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono">{neighborWithBalance.generated.toFixed(1)} kWh</TableCell>
                    <TableCell className="text-right font-mono">{neighborWithBalance.consumed.toFixed(1)} kWh</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={neighborWithBalance.status === 'Surplus' ? 'default' : 'destructive'}>
                          {neighborWithBalance.balance > 0 ? '+' : ''}{neighborWithBalance.balance.toFixed(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" onClick={() => setSelectedNeighbor(neighbor)}>Share Energy</Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {selectedNeighbor && (
        <ShareEnergyDialog
          neighbor={getNeighborWithBalance(selectedNeighbor)}
          isOpen={!!selectedNeighbor}
          onClose={() => setSelectedNeighbor(null)}
        />
      )}
    </>
  );
}
