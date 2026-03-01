#!/usr/bin/env python3
"""
CareerForge AI - Admin Backend API Tests
Tests all admin backend endpoints for authentication and functionality.
"""
import requests
import json
import os
from typing import Dict, Any

class CareerForgeAdminTester:
    def __init__(self):
        # Use production URL from environment
        self.base_url = "https://careerforge-ai-4.preview.emergentagent.com"
        self.api_url = f"{self.base_url}/api"
        self.admin_credentials = {
            "email": "admin@careerforge.ai",
            "password": "Admin123!"
        }
        self.headers = {}
        self.auth_token = None

    def authenticate_admin(self) -> bool:
        """Authenticate as admin user and get Bearer token"""
        try:
            url = f"{self.api_url}/auth/signin"
            response = requests.post(url, json=self.admin_credentials, timeout=30)

            if response.status_code == 200:
                data = response.json()
                self.auth_token = data.get('token')
                self.headers = {
                    "Authorization": f"Bearer {self.auth_token}",
                    "Content-Type": "application/json"
                }
                print("✅ Admin authentication successful")
                return True
            else:
                print(f"❌ Admin authentication failed: {response.status_code} - {response.text}")
                return False
        except Exception as e:
            print(f"❌ Admin authentication error: {str(e)}")
            return False

    def test_admin_stats(self) -> bool:
        """Test GET /api/admin/stats endpoint"""
        try:
            print("\n📊 Testing Admin Stats API...")
            url = f"{self.api_url}/admin/stats"
            response = requests.get(url, headers=self.headers, timeout=30)

            if response.status_code == 200:
                data = response.json()
                required_fields = ['totalUsers', 'totalTemplates', 'totalJobMatches', 'totalResumes']

                # Check if all required fields are present and numeric
                for field in required_fields:
                    if field not in data:
                        print(f"❌ Missing required field: {field}")
                        return False
                    if not isinstance(data[field], (int, float)):
                        print(f"❌ Field {field} is not numeric: {data[field]}")
                        return False

                print(f"✅ Admin stats working - Users: {data['totalUsers']}, Templates: {data['totalTemplates']}, Job Matches: {data['totalJobMatches']}")
                return True
            else:
                print(f"❌ Admin stats failed: {response.status_code} - {response.text}")
                return False
        except Exception as e:
            print(f"❌ Admin stats error: {str(e)}")
            return False

    def test_admin_resumes(self) -> Dict[str, Any]:
        """Test GET /api/admin/resumes endpoint"""
        try:
            print("\n📄 Testing Admin Resumes API...")
            url = f"{self.api_url}/admin/resumes"
            response = requests.get(url, headers=self.headers, timeout=30)

            if response.status_code == 200:
                data = response.json()
                print(f"✅ Admin resumes working - Found {len(data)} resumes")
                return {"success": True, "data": data}
            else:
                print(f"❌ Admin resumes failed: {response.status_code} - {response.text}")
                return {"success": False, "data": []}
        except Exception as e:
            print(f"❌ Admin resumes error: {str(e)}")
            return {"success": False, "data": []}

    def test_admin_resume_delete(self, resume_id: str) -> bool:
        """Test DELETE /api/admin/resumes/:id endpoint"""
        try:
            print(f"\n🗑️  Testing Admin Resume Delete API for ID: {resume_id}")
            url = f"{self.api_url}/admin/resumes/{resume_id}"
            response = requests.delete(url, headers=self.headers, timeout=30)

            if response.status_code == 200:
                data = response.json()
                print(f"✅ Admin resume delete working - {data.get('message', 'Deleted successfully')}")
                return True
            elif response.status_code == 404:
                print(f"✅ Admin resume delete working (404 expected for non-existent ID)")
                return True
            else:
                print(f"❌ Admin resume delete failed: {response.status_code} - {response.text}")
                return False
        except Exception as e:
            print(f"❌ Admin resume delete error: {str(e)}")
            return False

    def test_admin_settings(self) -> bool:
        """Test PUT /api/admin/settings endpoint"""
        try:
            print("\n⚙️  Testing Admin Settings API...")
            url = f"{self.api_url}/admin/settings"
            settings_data = {
                "siteName": "CareerForge AI Test",
                "maintenanceMode": False,
                "maxFileSize": 10,
                "enableNotifications": True
            }

            response = requests.put(url, headers=self.headers, json=settings_data, timeout=30)

            if response.status_code == 200:
                data = response.json()
                print(f"✅ Admin settings working - {data.get('message', 'Settings updated')}")
                return True
            else:
                print(f"❌ Admin settings failed: {response.status_code} - {response.text}")
                return False
        except Exception as e:
            print(f"❌ Admin settings error: {str(e)}")
            return False

    def test_admin_notifications_get(self) -> Dict[str, Any]:
        """Test GET /api/admin/notifications endpoint"""
        try:
            print("\n🔔 Testing Admin Notifications GET API...")
            url = f"{self.api_url}/admin/notifications"
            response = requests.get(url, headers=self.headers, timeout=30)

            if response.status_code == 200:
                data = response.json()
                print(f"✅ Admin notifications GET working - Found {len(data)} notifications")
                return {"success": True, "data": data}
            else:
                print(f"❌ Admin notifications GET failed: {response.status_code} - {response.text}")
                return {"success": False, "data": []}
        except Exception as e:
            print(f"❌ Admin notifications GET error: {str(e)}")
            return {"success": False, "data": []}

    def test_admin_notifications_post(self) -> Dict[str, Any]:
        """Test POST /api/admin/notifications endpoint"""
        try:
            print("\n📤 Testing Admin Notifications POST API...")
            url = f"{self.api_url}/admin/notifications"
            notification_data = {
                "type": "info",
                "title": "Test Notification",
                "message": "This is a test notification from admin backend test",
                "target": "all"
            }

            response = requests.post(url, headers=self.headers, json=notification_data, timeout=30)

            if response.status_code == 201:
                data = response.json()
                print(f"✅ Admin notifications POST working - Created notification ID: {data.get('id', 'unknown')}")
                return {"success": True, "notification_id": data.get('id')}
            else:
                print(f"❌ Admin notifications POST failed: {response.status_code} - {response.text}")
                return {"success": False, "notification_id": None}
        except Exception as e:
            print(f"❌ Admin notifications POST error: {str(e)}")
            return {"success": False, "notification_id": None}

    def test_admin_notifications_delete(self, notification_id: str) -> bool:
        """Test DELETE /api/admin/notifications/:id endpoint"""
        try:
            print(f"\n🗑️  Testing Admin Notifications DELETE API for ID: {notification_id}")
            url = f"{self.api_url}/admin/notifications/{notification_id}"
            response = requests.delete(url, headers=self.headers, timeout=30)

            if response.status_code == 200:
                data = response.json()
                print(f"✅ Admin notifications DELETE working - {data.get('message', 'Deleted successfully')}")
                return True
            elif response.status_code == 404:
                print(f"✅ Admin notifications DELETE working (404 expected for non-existent ID)")
                return True
            else:
                print(f"❌ Admin notifications DELETE failed: {response.status_code} - {response.text}")
                return False
        except Exception as e:
            print(f"❌ Admin notifications DELETE error: {str(e)}")
            return False

    def test_auth_error_cases(self) -> bool:
        """Test error cases without authentication"""
        try:
            print("\n🔒 Testing Authentication Error Cases...")

            # Test without token
            no_auth_headers = {"Content-Type": "application/json"}
            endpoints = [
                f"{self.api_url}/admin/stats",
                f"{self.api_url}/admin/resumes",
                f"{self.api_url}/admin/notifications"
            ]

            auth_errors = 0
            for endpoint in endpoints:
                response = requests.get(endpoint, headers=no_auth_headers, timeout=15)
                if response.status_code == 403:
                    auth_errors += 1
                else:
                    print(f"❌ Expected 403 for {endpoint}, got {response.status_code}")

            if auth_errors == len(endpoints):
                print(f"✅ Authentication protection working - All {auth_errors} endpoints properly protected")
                return True
            else:
                print(f"❌ Authentication protection failed - {auth_errors}/{len(endpoints)} endpoints protected")
                return False

        except Exception as e:
            print(f"❌ Auth error test failed: {str(e)}")
            return False

    def run_all_tests(self) -> Dict[str, bool]:
        """Run all admin backend tests"""
        print("🚀 Starting CareerForge AI Admin Backend Tests...")
        print(f"Base URL: {self.base_url}")

        results = {}

        # 1. Authenticate first
        if not self.authenticate_admin():
            print("❌ Cannot proceed without admin authentication")
            return {"authentication": False}

        # 2. Test admin stats
        results["admin_stats"] = self.test_admin_stats()

        # 3. Test admin resumes
        resumes_result = self.test_admin_resumes()
        results["admin_resumes_get"] = resumes_result["success"]

        # 4. Test resume delete with a test ID (should return 404 which is expected)
        results["admin_resumes_delete"] = self.test_admin_resume_delete("test-resume-id-123")

        # 5. Test admin settings
        results["admin_settings"] = self.test_admin_settings()

        # 6. Test admin notifications GET
        notifications_result = self.test_admin_notifications_get()
        results["admin_notifications_get"] = notifications_result["success"]

        # 7. Test admin notifications POST
        post_result = self.test_admin_notifications_post()
        results["admin_notifications_post"] = post_result["success"]

        # 8. Test admin notifications DELETE (using created notification if available)
        if post_result["notification_id"]:
            results["admin_notifications_delete"] = self.test_admin_notifications_delete(post_result["notification_id"])
        else:
            results["admin_notifications_delete"] = self.test_admin_notifications_delete("test-notification-id-123")

        # 9. Test authentication error cases
        results["auth_error_protection"] = self.test_auth_error_cases()

        return results


def main():
    """Main test runner"""
    try:
        tester = CareerForgeAdminTester()
        results = tester.run_all_tests()

        # Print summary
        print("\n" + "="*60)
        print("📋 ADMIN BACKEND TEST SUMMARY")
        print("="*60)

        passed = 0
        total = len(results)

        for test_name, result in results.items():
            status = "✅ PASS" if result else "❌ FAIL"
            print(f"{test_name.replace('_', ' ').title()}: {status}")
            if result:
                passed += 1

        print(f"\n🎯 Results: {passed}/{total} tests passed ({(passed/total)*100:.1f}%)")

        if passed == total:
            print("🎉 All admin backend tests passed!")
        else:
            print("⚠️  Some admin backend tests failed - check details above")

        return results

    except Exception as e:
        print(f"❌ Test runner failed: {str(e)}")
        return {"error": str(e)}


if __name__ == "__main__":
    main()