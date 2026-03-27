from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(["GET"])
def project_home(request):
	return Response(
		{
			"project": "PS GAMING HUB",
			"status": "ready",
			"message": "Django DRF setup completed successfully.",
		}
	)
