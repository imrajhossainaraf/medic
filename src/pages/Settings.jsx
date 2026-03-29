import React, { useState } from 'react';
import { User, Lock, Bell, Store, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import PageHeader from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Settings" 
        description="Configure your pharmacy information and account preferences."
      />

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 space-y-1">
          <Button 
            variant={activeTab === 'general' ? 'secondary' : 'ghost'} 
            className={cn("w-full justify-start gap-3", activeTab === 'general' && "bg-muted text-foreground font-medium")}
            onClick={() => setActiveTab('general')}
          >
            <Store size={18} />
            General
          </Button>
          <Button 
            variant={activeTab === 'security' ? 'secondary' : 'ghost'} 
            className={cn("w-full justify-start gap-3", activeTab === 'security' && "bg-muted text-foreground font-medium")}
            onClick={() => setActiveTab('security')}
          >
            <Lock size={18} />
            Security
          </Button>
          <Button 
            variant={activeTab === 'notifications' ? 'secondary' : 'ghost'} 
            className={cn("w-full justify-start gap-3", activeTab === 'notifications' && "bg-muted text-foreground font-medium")}
            onClick={() => setActiveTab('notifications')}
          >
            <Bell size={18} />
            Notifications
          </Button>
        </div>

        {/* Tab Content */}
        <div className="flex-1">
          {activeTab === 'general' && (
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Business Information</CardTitle>
                <CardDescription>Update your pharmacy's public details and localization.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="biz-name">Business Name</Label>
                    <Input id="biz-name" defaultValue="Adnan's Pharma" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" defaultValue="+880 1712 345678" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" defaultValue="123 Pharma Street, Dhaka, Bangladesh" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Input id="currency" defaultValue="BDT (৳)" disabled className="bg-muted" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="threshold">Low Stock Threshold</Label>
                    <Input id="threshold" type="number" defaultValue="50" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t pt-6">
                <Button className="gap-2">
                  <Save size={18} />
                  Save Changes
                </Button>
              </CardFooter>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>Manage your password and account security.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="max-w-md space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-pass">Current Password</Label>
                    <Input id="current-pass" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-pass">New Password</Label>
                    <Input id="new-pass" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-pass">Confirm New Password</Label>
                    <Input id="confirm-pass" type="password" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t pt-6">
                <Button className="gap-2">
                  <Save size={18} />
                  Update Password
                </Button>
              </CardFooter>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose how you want to be alerted about inventory changes.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium text-foreground">Low Stock Alerts</p>
                    <p className="text-sm text-muted-foreground">Get notified when medicine stock falls below threshold.</p>
                  </div>
                  <div className="h-6 w-11 bg-primary rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 bg-background h-4 w-4 rounded-full shadow-sm" />
                  </div>
                </div>
                <div className="flex items-center justify-between py-2 border-t">
                  <div>
                    <p className="font-medium text-foreground">Email Reports</p>
                    <p className="text-sm text-muted-foreground">Receive weekly sales and inventory reports via email.</p>
                  </div>
                  <div className="h-6 w-11 bg-muted rounded-full relative cursor-pointer">
                    <div className="absolute left-1 top-1 bg-background h-4 w-4 rounded-full shadow-sm" />
                  </div>
                </div>
                <div className="flex items-center justify-between py-2 border-t">
                  <div>
                    <p className="font-medium text-foreground">Expiry Notifications</p>
                    <p className="text-sm text-muted-foreground">Alerts for medicines nearing their expiry date.</p>
                  </div>
                  <div className="h-6 w-11 bg-primary rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 bg-background h-4 w-4 rounded-full shadow-sm" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t pt-6">
                <Button className="gap-2">
                  <Save size={18} />
                  Save Preferences
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
