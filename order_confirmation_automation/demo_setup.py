#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Demo setup script for Order Confirmation Automation module
This script helps test the module functionality
"""

import sys
import os

def print_module_info():
    """Print module information"""
    print("=" * 60)
    print("🚀 Order Confirmation Automation Module")
    print("=" * 60)
    print("📧 تأكيد الطلبات التلقائي مع إرسال رسائل للعملاء")
    print("")
    print("المميزات:")
    print("✅ إرسال تلقائي عند تأكيد الطلب")
    print("✅ زر إرسال يدوي")
    print("✅ قالب بريد إلكتروني باللغة العربية")
    print("✅ تتبع حالة الإرسال")
    print("✅ تخصيص أيام التسليم")
    print("")
    print("الملفات المنشأة:")
    
def check_files():
    """Check if all required files exist"""
    required_files = [
        '__manifest__.py',
        '__init__.py',
        'models/__init__.py',
        'models/sale_order.py',
        'views/sale_order_views.xml',
        'data/email_templates.xml',
        'data/automated_actions.xml',
        'security/ir.model.access.csv',
        'README.md'
    ]
    
    base_path = '/workspace/order_confirmation_automation'
    
    for file_path in required_files:
        full_path = os.path.join(base_path, file_path)
        if os.path.exists(full_path):
            print(f"✅ {file_path}")
        else:
            print(f"❌ {file_path} - مفقود!")
    
    print("")
    print("تعليمات التثبيت:")
    print("1. انسخ مجلد order_confirmation_automation إلى مجلد addons")
    print("2. أعد تشغيل Odoo")
    print("3. حدث قائمة التطبيقات")
    print("4. ثبت الـ module")
    print("")
    print("الاستخدام:")
    print("- عند تأكيد الطلب، سيتم الإرسال تلقائياً")
    print("- يمكن الإرسال يدوياً بالضغط على الزر")
    print("- يمكن تخصيص عدد أيام التسليم")

if __name__ == "__main__":
    print_module_info()
    check_files()