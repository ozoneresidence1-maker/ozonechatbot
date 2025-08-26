# 🚀 DEPLOYMENT CHECKLIST - Ozone Residence Chatbot

## ✅ Pre-deployment (Local)
- [x] All files copied to production-deploy/
- [x] Environment variables configured
- [x] Production scripts created
- [x] Nginx configuration ready

## 🚀 On Server Deployment
- [ ] Transfer production-deploy/ folder to server
- [ ] Run install-on-server.sh as root
- [ ] Verify service is running: systemctl status ozone-chatbot
- [ ] Test API endpoints: ./test-chatbot.sh

## 🌐 Nginx Configuration
- [ ] Add nginx-chatbot.conf content to your Nginx server block
- [ ] Restart Nginx: systemctl restart nginx
- [ ] Test website loads correctly
- [ ] Test chatbot appears on website

## 🔍 Final Testing
- [ ] Chatbot loads on ozoneresidence.ro
- [ ] Booking form appears correctly
- [ ] Time slots are fetched
- [ ] Bookings are sent to Google Calendar
- [ ] Confirmation messages work

## 📊 Monitoring
- [ ] Check logs: journalctl -u ozone-chatbot -f
- [ ] Monitor server resources
- [ ] Test booking functionality
- [ ] Verify Google Calendar integration

## 🆘 Troubleshooting
- Check service status: systemctl status ozone-chatbot
- Check logs: journalctl -u ozone-chatbot -f
- Restart service: systemctl restart ozone-chatbot
- Check port: netstat -tlnp | grep 3001
