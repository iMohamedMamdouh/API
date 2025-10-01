# -*- coding: utf-8 -*-
{
    'name': 'Order Confirmation Automation',
    'version': '15.0.1.0.0',
    'category': 'Sales',
    'summary': 'Automate order confirmation emails with delivery timeline',
    'description': """
        This module adds automation to send confirmation emails to customers
        when orders are confirmed, including delivery timeline information.
        
        Features:
        - Automatic email sending when order is confirmed
        - Manual button to send confirmation email
        - Customizable delivery timeline message
        - Arabic language support
    """,
    'author': 'Your Company',
    'website': 'https://www.yourcompany.com',
    'depends': [
        'base',
        'sale',
        'mail',
    ],
    'data': [
        'security/ir.model.access.csv',
        'data/email_templates.xml',
        'views/sale_order_views.xml',
        'data/automated_actions.xml',
    ],
    'installable': True,
    'auto_install': False,
    'application': False,
}