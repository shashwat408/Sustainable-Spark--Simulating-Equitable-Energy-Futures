'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ShareEnergyDialog } from "./share-energy-dialog";

const neighbors = [
  { id: '2', name: 'Alex Johnson', email: 'alex@example.com', balance: 2.5, status: 'Surplus' },
  { id: '3', name: 'Maria Garcia', email: 'maria@example.com', balance: -1.2, status: 'Deficit' },
  { id: '4', name: 'Chen Wei', email: 'chen@example.com', balance: 0.8, status: 'Surplus' },
  { id: '5', name: 'Fatima Al-Fassi', email: 'fatima@example.com', balance: -0.5, status: 'Deficit' },
];

type Neighbor = typeof neighbors[0];

export default function NeighborListCard() {
  const [selectedNeighbor, setSelectedNeighbor] = useState<Neighbor | null>(null);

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
                <TableHead className="text-right">Balance (kWh)</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {neighbors.map((neighbor) => (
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
                  <TableCell className="text-right">
                    <Badge variant={neighbor.status === 'Surplus' ? 'default' : 'destructive'}>
                        {neighbor.balance > 0 ? `+${neighbor.balance}` : neighbor.balance}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" onClick={() => setSelectedNeighbor(neighbor)}>Share Energy</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {selectedNeighbor && (
        <ShareEnergyDialog
          neighbor={selectedNeighbor}
          isOpen={!!selectedNeighbor}
          onClose={() => setSelectedNeighbor(null)}
        />
      )}
    </>
  );
}
