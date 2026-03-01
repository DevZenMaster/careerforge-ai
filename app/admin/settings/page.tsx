/**
 * Admin System Settings
 * Platform configuration and settings management
 */
'use client';

import React, { useState } from 'react';
import {
    Settings,
    Mail,
    Key,
    Globe,
    Shield,
    Database,
    Bell,
    Save,
    RefreshCw,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export default function AdminSettings() {
    const [saving, setSaving] = useState(false);
    const [settings, setSettings] = useState({
        // Platform Settings
        siteName: 'CareerForge AI',
        siteUrl: 'https://careerforge.ai',
        supportEmail: 'support@careerforge.ai',
        maintenanceMode: false,

        // Email Settings
        smtpHost: 'smtp.gmail.com',
        smtpPort: '587',
        smtpUser: '',
        smtpPassword: '',
        emailFrom: 'noreply@careerforge.ai',

        // API Keys
        openaiKey: process.env.NEXT_PUBLIC_OPENAI_KEY || '',
        stripeKey: '',
        googleAnalyticsId: '',

        // Security Settings
        enableTwoFactor: true,
        sessionTimeout: '7',
        passwordMinLength: '8',
        requireStrongPassword: true,

        // Notification Settings
        enableEmailNotifications: true,
        enablePushNotifications: false,
        notifyNewUsers: true,
        notifyNewMatches: true,
    });

    const handleSave = async () => {
        setSaving(true);
        try {
            const response = await fetch('/api/admin/settings', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                body: JSON.stringify(settings),
            });

            if (response.ok) {
                alert('Settings saved successfully!');
            } else {
                alert('Failed to save settings');
            }
        } catch (error) {
            console.error('Failed to save settings:', error);
            alert('Failed to save settings');
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (key: string, value: any) => {
        setSettings({ ...settings, [key]: value });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
                    <p className="text-gray-500 mt-1">
                        Configure platform settings, API keys, and preferences
                    </p>
                </div>
                <Button onClick={handleSave} disabled={saving}>
                    {saving ? (
                        <>
                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="w-4 h-4 mr-2" />
                            Save Changes
                        </>
                    )}
                </Button>
            </div>

            {/* Platform Settings */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-blue-600" />
                        <CardTitle>Platform Settings</CardTitle>
                    </div>
                    <CardDescription>Basic platform configuration</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="siteName">Site Name</Label>
                            <Input
                                id="siteName"
                                value={settings.siteName}
                                onChange={(e) => handleChange('siteName', e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="siteUrl">Site URL</Label>
                            <Input
                                id="siteUrl"
                                value={settings.siteUrl}
                                onChange={(e) => handleChange('siteUrl', e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="supportEmail">Support Email</Label>
                            <Input
                                id="supportEmail"
                                type="email"
                                value={settings.supportEmail}
                                onChange={(e) => handleChange('supportEmail', e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t">
                        <div>
                            <p className="font-medium text-gray-900">Maintenance Mode</p>
                            <p className="text-sm text-gray-500">Enable to temporarily disable the site</p>
                        </div>
                        <Switch
                            checked={settings.maintenanceMode}
                            onCheckedChange={(checked) => handleChange('maintenanceMode', checked)}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Email Settings */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Mail className="w-5 h-5 text-green-600" />
                        <CardTitle>Email Settings</CardTitle>
                    </div>
                    <CardDescription>SMTP configuration for sending emails</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="smtpHost">SMTP Host</Label>
                            <Input
                                id="smtpHost"
                                value={settings.smtpHost}
                                onChange={(e) => handleChange('smtpHost', e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="smtpPort">SMTP Port</Label>
                            <Input
                                id="smtpPort"
                                value={settings.smtpPort}
                                onChange={(e) => handleChange('smtpPort', e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="smtpUser">SMTP Username</Label>
                            <Input
                                id="smtpUser"
                                value={settings.smtpUser}
                                onChange={(e) => handleChange('smtpUser', e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="smtpPassword">SMTP Password</Label>
                            <Input
                                id="smtpPassword"
                                type="password"
                                value={settings.smtpPassword}
                                onChange={(e) => handleChange('smtpPassword', e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="emailFrom">From Email</Label>
                            <Input
                                id="emailFrom"
                                type="email"
                                value={settings.emailFrom}
                                onChange={(e) => handleChange('emailFrom', e.target.value)}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* API Keys */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Key className="w-5 h-5 text-purple-600" />
                        <CardTitle>API Keys</CardTitle>
                    </div>
                    <CardDescription>Third-party service API keys and credentials</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="openaiKey">OpenAI API Key</Label>
                            <Input
                                id="openaiKey"
                                type="password"
                                placeholder="sk-..."
                                value={settings.openaiKey}
                                onChange={(e) => handleChange('openaiKey', e.target.value)}
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Used for AI-powered resume analysis and job matching
                            </p>
                        </div>
                        <div>
                            <Label htmlFor="stripeKey">Stripe API Key</Label>
                            <Input
                                id="stripeKey"
                                type="password"
                                placeholder="sk_..."
                                value={settings.stripeKey}
                                onChange={(e) => handleChange('stripeKey', e.target.value)}
                            />
                            <p className="text-xs text-gray-500 mt-1">For payment processing</p>
                        </div>
                        <div>
                            <Label htmlFor="googleAnalyticsId">Google Analytics ID</Label>
                            <Input
                                id="googleAnalyticsId"
                                placeholder="G-XXXXXXXXXX"
                                value={settings.googleAnalyticsId}
                                onChange={(e) => handleChange('googleAnalyticsId', e.target.value)}
                            />
                            <p className="text-xs text-gray-500 mt-1">For tracking website analytics</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Security Settings */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-red-600" />
                        <CardTitle>Security Settings</CardTitle>
                    </div>
                    <CardDescription>Authentication and security configuration</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                            <p className="text-sm text-gray-500">Require 2FA for admin accounts</p>
                        </div>
                        <Switch
                            checked={settings.enableTwoFactor}
                            onCheckedChange={(checked) => handleChange('enableTwoFactor', checked)}
                        />
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t">
                        <div>
                            <p className="font-medium text-gray-900">Require Strong Passwords</p>
                            <p className="text-sm text-gray-500">
                                Enforce uppercase, lowercase, numbers, and symbols
                            </p>
                        </div>
                        <Switch
                            checked={settings.requireStrongPassword}
                            onCheckedChange={(checked) => handleChange('requireStrongPassword', checked)}
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                        <div>
                            <Label htmlFor="sessionTimeout">Session Timeout (days)</Label>
                            <Input
                                id="sessionTimeout"
                                type="number"
                                value={settings.sessionTimeout}
                                onChange={(e) => handleChange('sessionTimeout', e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="passwordMinLength">Min Password Length</Label>
                            <Input
                                id="passwordMinLength"
                                type="number"
                                value={settings.passwordMinLength}
                                onChange={(e) => handleChange('passwordMinLength', e.target.value)}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Bell className="w-5 h-5 text-orange-600" />
                        <CardTitle>Notification Settings</CardTitle>
                    </div>
                    <CardDescription>Configure system notifications and alerts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900">Email Notifications</p>
                            <p className="text-sm text-gray-500">Send notifications via email</p>
                        </div>
                        <Switch
                            checked={settings.enableEmailNotifications}
                            onCheckedChange={(checked) => handleChange('enableEmailNotifications', checked)}
                        />
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t">
                        <div>
                            <p className="font-medium text-gray-900">Push Notifications</p>
                            <p className="text-sm text-gray-500">Send browser push notifications</p>
                        </div>
                        <Switch
                            checked={settings.enablePushNotifications}
                            onCheckedChange={(checked) => handleChange('enablePushNotifications', checked)}
                        />
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t">
                        <div>
                            <p className="font-medium text-gray-900">Notify on New Users</p>
                            <p className="text-sm text-gray-500">Alert admins when users sign up</p>
                        </div>
                        <Switch
                            checked={settings.notifyNewUsers}
                            onCheckedChange={(checked) => handleChange('notifyNewUsers', checked)}
                        />
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t">
                        <div>
                            <p className="font-medium text-gray-900">Notify on Job Matches</p>
                            <p className="text-sm text-gray-500">Alert on successful job matches</p>
                        </div>
                        <Switch
                            checked={settings.notifyNewMatches}
                            onCheckedChange={(checked) => handleChange('notifyNewMatches', checked)}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Database Info */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Database className="w-5 h-5 text-indigo-600" />
                        <CardTitle>Database Information</CardTitle>
                    </div>
                    <CardDescription>Current database status and information</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600">Database Type</p>
                            <p className="text-lg font-semibold text-gray-900 mt-1">MongoDB</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600">Status</p>
                            <p className="text-lg font-semibold text-green-600 mt-1">Connected</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600">Last Backup</p>
                            <p className="text-lg font-semibold text-gray-900 mt-1">2 hours ago</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
