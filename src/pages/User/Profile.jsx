import React, { useState } from "react";
import Button from "../../components/Button";

import {
  User,
  Mail,
  Phone,
  MapPin,
  Camera,
  Edit3,
  Save,
  X,
  Settings,
  Shield,
  Bell,
  CreditCard,
  Check
} from "lucide-react";

// --- MOCK DATA ---
const initialUserData = {
  name: "Alex Johnson",
  email: "alex.johnson@example.com",
  phone: "+1 (555) 123-4567",
  address: "123 Main Street, San Francisco, CA 94102",
  profile_picture_url: null,
  created_at: "2023-06-15",
  plan: "Pro Plan",
  plan_price: "$29.99/month"
};

const initialSettings = {
  email_notifications: true,
  marketing_emails: false,
  security_alerts: true,
  product_updates: true
};

export default function UserProfile() {
  const [userData, setUserData] = useState(initialUserData);
  const [settings, setSettings] = useState(initialSettings);
  const [editingField, setEditingField] = useState(null);
  const [tempValue, setTempValue] = useState("");
  const [hasChanges, setHasChanges] = useState(false);

  // Profile editing handlers
  const startEditing = (field) => {
    setEditingField(field);
    setTempValue(userData[field]);
  };

  const cancelEditing = () => {
    setEditingField(null);
    setTempValue("");
  };

  const saveField = (field) => {
    setUserData(prev => ({ ...prev, [field]: tempValue }));
    setEditingField(null);
    setTempValue("");
    setHasChanges(true);
  };

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({ ...prev, [setting]: value }));
    setHasChanges(true);
  };

  const saveAllChanges = () => {
    alert(`Profile updated!\n\nUser Data: ${JSON.stringify(userData, null, 2)}\n\nSettings: ${JSON.stringify(settings, null, 2)}`);
    setHasChanges(false);
  };

  const handleProfilePictureUpload = () => {
    alert("Profile picture upload functionality would be implemented here.");
  };

  const handlePasswordChange = () => {
    alert("Password change functionality would open a secure modal/form.");
  };

  return (
    <div className="bg-slate-900 text-slate-300 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Profile Settings</h1>
              <p className="text-lg text-slate-400">Manage your account information and preferences</p>
            </div>
            {hasChanges && (
              <Button 
                onClick={saveAllChanges}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
              >
                <Save className="w-4 h-4 mr-2" />
                Save All Changes
              </Button>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800/50 border-slate-700 text-slate-300">
              <CardHeader className="border-b border-slate-700">
                <CardTitle className="text-2xl font-bold text-white flex items-center gap-3">
                  <User className="w-6 h-6" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-8">
                {/* Profile Picture Section */}
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="w-24 h-24 bg-slate-700 rounded-full flex items-center justify-center border-2 border-slate-600">
                      {userData.profile_picture_url ? (
                        <img 
                          src={userData.profile_picture_url} 
                          alt="Profile" 
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <User className="w-12 h-12 text-slate-500" />
                      )}
                    </div>
                    <Button
                      size="sm"
                      onClick={handleProfilePictureUpload}
                      className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-emerald-600 hover:bg-emerald-700 p-0"
                    >
                      <Camera className="w-4 h-4" />
                    </Button>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{userData.name}</h3>
                    <p className="text-slate-400">Member since {new Date(userData.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</p>
                    <Badge className="mt-2 bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                      <CreditCard className="w-3 h-3 mr-1" />
                      {userData.plan}
                    </Badge>
                  </div>
                </div>

                {/* Editable Fields */}
                <div className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <Label className="text-slate-400 text-sm">Full Name</Label>
                    <div className="flex items-center gap-3 mt-2">
                      {editingField === 'name' ? (
                        <>
                          <Input
                            value={tempValue}
                            onChange={(e) => setTempValue(e.target.value)}
                            className="bg-slate-700 border-slate-600 text-white"
                            autoFocus
                          />
                          <Button size="sm" onClick={() => saveField('name')} className="bg-emerald-600 hover:bg-emerald-700 p-2">
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={cancelEditing} className="p-2">
                            <X className="w-4 h-4" />
                          </Button>
                        </>
                      ) : (
                        <>
                          <div className="flex-1 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                            <span className="text-white">{userData.name}</span>
                          </div>
                          <Button size="sm" variant="ghost" onClick={() => startEditing('name')} className="p-2">
                            <Edit3 className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Email Field (Non-editable) */}
                  <div>
                    <Label className="text-slate-400 text-sm">Email Address</Label>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex-1 p-3 bg-slate-800/30 rounded-lg border border-slate-700">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-slate-500" />
                          <span className="text-slate-400">{userData.email}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-slate-700 text-slate-400 border-slate-600">
                        Verified
                      </Badge>
                    </div>
                  </div>

                  {/* Phone Field */}
                  <div>
                    <Label className="text-slate-400 text-sm">Phone Number</Label>
                    <div className="flex items-center gap-3 mt-2">
                      {editingField === 'phone' ? (
                        <>
                          <Input
                            value={tempValue}
                            onChange={(e) => setTempValue(e.target.value)}
                            className="bg-slate-700 border-slate-600 text-white"
                            autoFocus
                          />
                          <Button size="sm" onClick={() => saveField('phone')} className="bg-emerald-600 hover:bg-emerald-700 p-2">
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={cancelEditing} className="p-2">
                            <X className="w-4 h-4" />
                          </Button>
                        </>
                      ) : (
                        <>
                          <div className="flex-1 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-slate-500" />
                              <span className="text-white">{userData.phone}</span>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost" onClick={() => startEditing('phone')} className="p-2">
                            <Edit3 className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Address Field */}
                  <div>
                    <Label className="text-slate-400 text-sm">Address</Label>
                    <div className="flex items-start gap-3 mt-2">
                      {editingField === 'address' ? (
                        <>
                          <Textarea
                            value={tempValue}
                            onChange={(e) => setTempValue(e.target.value)}
                            className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                            autoFocus
                          />
                          <div className="flex flex-col gap-2">
                            <Button size="sm" onClick={() => saveField('address')} className="bg-emerald-600 hover:bg-emerald-700 p-2">
                              <Check className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" onClick={cancelEditing} className="p-2">
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex-1 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                            <div className="flex items-start gap-2">
                              <MapPin className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
                              <span className="text-white">{userData.address}</span>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost" onClick={() => startEditing('address')} className="p-2 mt-1">
                            <Edit3 className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Account Settings Sidebar */}
          <div className="space-y-6">
            {/* Security Settings */}
            <Card className="bg-slate-800/50 border-slate-700 text-slate-300">
              <CardHeader className="border-b border-slate-700">
                <CardTitle className="text-xl font-bold text-white flex items-center gap-3">
                  <Shield className="w-5 h-5" />
                  Security
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Button 
                  onClick={handlePasswordChange}
                  className="w-full bg-slate-700 hover:bg-slate-600 text-white"
                >
                  Change Password
                </Button>
                <p className="text-xs text-slate-400 mt-2">Last changed 3 months ago</p>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card className="bg-slate-800/50 border-slate-700 text-slate-300">
              <CardHeader className="border-b border-slate-700">
                <CardTitle className="text-xl font-bold text-white flex items-center gap-3">
                  <Bell className="w-5 h-5" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-white text-sm font-medium">Email Notifications</Label>
                    <p className="text-xs text-slate-400">Receive email updates</p>
                  </div>
                  <Switch
                    checked={settings.email_notifications}
                    onCheckedChange={(checked) => handleSettingChange('email_notifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-white text-sm font-medium">Marketing Emails</Label>
                    <p className="text-xs text-slate-400">Product updates & offers</p>
                  </div>
                  <Switch
                    checked={settings.marketing_emails}
                    onCheckedChange={(checked) => handleSettingChange('marketing_emails', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-white text-sm font-medium">Security Alerts</Label>
                    <p className="text-xs text-slate-400">Login & security events</p>
                  </div>
                  <Switch
                    checked={settings.security_alerts}
                    onCheckedChange={(checked) => handleSettingChange('security_alerts', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-white text-sm font-medium">Product Updates</Label>
                    <p className="text-xs text-slate-400">New features & changes</p>
                  </div>
                  <Switch
                    checked={settings.product_updates}
                    onCheckedChange={(checked) => handleSettingChange('product_updates', checked)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Subscription Summary */}
            <Card className="bg-slate-800/50 border-slate-700 text-slate-300">
              <CardHeader className="border-b border-slate-700">
                <CardTitle className="text-xl font-bold text-white flex items-center gap-3">
                  <CreditCard className="w-5 h-5" />
                  Subscription
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-400">{userData.plan}</div>
                  <div className="text-slate-400 mb-4">{userData.plan_price}</div>
                  <Button variant="outline" className="w-full border-slate-600 hover:bg-slate-700 hover:text-white">
                    Manage Subscription
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}