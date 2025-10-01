# -*- coding: utf-8 -*-
from odoo import models, fields, api, _
from odoo.exceptions import UserError
from datetime import datetime, timedelta


class SaleOrder(models.Model):
    _inherit = 'sale.order'

    confirmation_email_sent = fields.Boolean(
        string='Confirmation Email Sent',
        default=False,
        help='Indicates if the confirmation email has been sent to the customer'
    )
    
    estimated_delivery_days = fields.Integer(
        string='Estimated Delivery Days',
        default=4,
        help='Number of days for estimated delivery'
    )

    def action_confirm(self):
        """Override the confirm action to automatically send confirmation email"""
        result = super(SaleOrder, self).action_confirm()
        
        # Automatically send confirmation email when order is confirmed
        for order in self:
            if not order.confirmation_email_sent:
                order.action_send_confirmation_email()
        
        return result

    def action_send_confirmation_email(self):
        """Send confirmation email to customer with delivery timeline"""
        self.ensure_one()
        
        if not self.partner_id.email:
            raise UserError(_('Customer does not have an email address configured.'))
        
        # Get the email template
        template = self.env.ref('order_confirmation_automation.email_template_order_confirmation', raise_if_not_found=False)
        
        if not template:
            raise UserError(_('Email template not found. Please contact your administrator.'))
        
        # Send the email
        try:
            template.send_mail(self.id, force_send=True)
            self.confirmation_email_sent = True
            
            # Log a message in the chatter
            self.message_post(
                body=_('Order confirmation email sent to customer: %s') % self.partner_id.email,
                message_type='notification'
            )
            
            return {
                'type': 'ir.actions.client',
                'tag': 'display_notification',
                'params': {
                    'title': _('Success'),
                    'message': _('Confirmation email sent successfully to %s') % self.partner_id.email,
                    'type': 'success',
                    'sticky': False,
                }
            }
            
        except Exception as e:
            raise UserError(_('Failed to send confirmation email: %s') % str(e))

    def get_estimated_delivery_date(self):
        """Calculate estimated delivery date based on confirmation date and delivery days"""
        self.ensure_one()
        
        if self.date_order and self.estimated_delivery_days:
            confirmation_date = fields.Datetime.from_string(self.date_order)
            delivery_date = confirmation_date + timedelta(days=self.estimated_delivery_days)
            return delivery_date.strftime('%Y-%m-%d')
        
        return False

    def get_delivery_timeline_text(self):
        """Get the delivery timeline text in Arabic"""
        self.ensure_one()
        
        if self.estimated_delivery_days:
            if self.estimated_delivery_days == 1:
                return "سوف يصل طلبكم خلال يوم واحد"
            elif self.estimated_delivery_days == 2:
                return "سوف يصل طلبكم خلال يومين"
            elif self.estimated_delivery_days <= 10:
                return f"سوف يصل طلبكم خلال {self.estimated_delivery_days} أيام"
            else:
                return f"سوف يصل طلبكم خلال {self.estimated_delivery_days} يوماً"
        
        return "سوف يصل طلبكم قريباً"