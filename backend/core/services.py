import requests
from django.conf import settings
import logging

logger = logging.getLogger(__name__)

class ServiceBroker:
    """
    Handles communication from Organization LMS to other microservices.
    """

    @staticmethod
    def _send_event(service_name, endpoint, payload):
        base_url = settings.MICROSERVICES.get(service_name)
        if not base_url:
            logger.error(f"Service URL for {service_name} not found.")
            return False

        url = f"{base_url}/{endpoint}"
        try:
            headers = {'Content-Type': 'application/json', 'X-Service-Auth': 'superadmin-secret'}
            response = requests.post(url, json=payload, headers=headers, timeout=5)
            response.raise_for_status()
            return True
        except requests.exceptions.RequestException as e:
            logger.error(f"Failed to communicate with {service_name} at {url}: {e}")
            return False

    @classmethod
    def sync_department_to_dept_head(cls, dept_name, dept_code, faculty_count=0):
        """Notifies Department Head dashboard to sync a department."""
        payload = {"dept_name": dept_name, "dept_code": dept_code, "faculty_count": faculty_count}
        return cls._send_event('DEPT_HEAD', 'sync-department/', payload)

    @classmethod
    def notify_course_approval_to_dept_head(cls, course_title, author_name, dept_code):
        """Notifies Department Head dashboard of a new course approval request."""
        payload = {"course_title": course_title, "author_name": author_name, "dept_code": dept_code}
        return cls._send_event('DEPT_HEAD', 'notify-course-approval/', payload)

    @classmethod
    def create_dept_head_user(cls, email, name, password, dept_code, dept_name):
        """Creates a Department Head user account in the Department Head microservice."""
        payload = {
            "email": email,
            "name": name,
            "password": password,
            "dept_code": dept_code,
            "dept_name": dept_name
        }
        return cls._send_event('DEPT_HEAD', 'create-dept-head-user/', payload)

