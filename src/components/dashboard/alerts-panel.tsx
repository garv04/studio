'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DUMMY_ALERTS } from '@/lib/dummy-data';
import type { Alert } from '@/types';
import { ClientOnly } from '../client-only';

export function AlertsPanel() {
  const [alerts] = useState<Alert[]>(DUMMY_ALERTS);

  const getSeverityBadge = (severity: 'Low' | 'Medium' | 'High') => {
    return {
      Low: 'secondary',
      Medium: 'default',
      High: 'destructive',
    }[severity] as 'secondary' | 'default' | 'destructive';
  };

  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Severity</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Transaction ID</TableHead>
              <TableHead className="text-right">Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alerts.map((alert) => (
              <TableRow key={alert.id}>
                <TableCell>
                  <Badge variant={getSeverityBadge(alert.severity)}>
                    {alert.severity}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium">
                  {alert.description}
                </TableCell>
                <TableCell className="font-mono text-xs">
                    {alert.transactionId}
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  <ClientOnly>
                    {new Date(alert.timestamp).toLocaleString()}
                  </ClientOnly>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
