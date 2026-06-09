import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Add Bridge Outputs",
					"value": "Add Bridge Outputs",
					"action": "Add Bridge Outputs",
					"description": "Adds outputs to an existing bridge.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/bridges/{{$parameter[\"bridgeArn\"]}}/outputs"
						}
					}
				},
				{
					"name": "Add Bridge Sources",
					"value": "Add Bridge Sources",
					"action": "Add Bridge Sources",
					"description": "Adds sources to an existing bridge.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/bridges/{{$parameter[\"bridgeArn\"]}}/sources"
						}
					}
				},
				{
					"name": "Add Flow Media Streams",
					"value": "Add Flow Media Streams",
					"action": "Add Flow Media Streams",
					"description": "Adds media streams to an existing flow. After you add a media stream to a flow, you can associate it with a source and/or an output that uses the ST 2110 JPEG XS or CDI protocol.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/mediaStreams"
						}
					}
				},
				{
					"name": "Add Flow Outputs",
					"value": "Add Flow Outputs",
					"action": "Add Flow Outputs",
					"description": "Adds outputs to an existing flow. You can create up to 50 outputs per flow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/outputs"
						}
					}
				},
				{
					"name": "Add Flow Sources",
					"value": "Add Flow Sources",
					"action": "Add Flow Sources",
					"description": "Adds Sources to flow",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/source"
						}
					}
				},
				{
					"name": "Add Flow Vpc Interfaces",
					"value": "Add Flow Vpc Interfaces",
					"action": "Add Flow Vpc Interfaces",
					"description": "Adds VPC interfaces to flow",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/vpcInterfaces"
						}
					}
				},
				{
					"name": "Create Bridge",
					"value": "Create Bridge",
					"action": "Create Bridge",
					"description": "Creates a new bridge. The request must include one source.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/bridges"
						}
					}
				},
				{
					"name": "List Bridges",
					"value": "List Bridges",
					"action": "List Bridges",
					"description": "Displays a list of bridges that are associated with this account and an optionally specified Arn. This request returns a paginated result.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/bridges"
						}
					}
				},
				{
					"name": "Create Flow",
					"value": "Create Flow",
					"action": "Create Flow",
					"description": "Creates a new flow. The request must include one source. The request optionally can include outputs (up to 50) and entitlements (up to 50).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/flows"
						}
					}
				},
				{
					"name": "List Flows",
					"value": "List Flows",
					"action": "List Flows",
					"description": "Displays a list of flows that are associated with this account. This request returns a paginated result.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/flows"
						}
					}
				},
				{
					"name": "Create Gateway",
					"value": "Create Gateway",
					"action": "Create Gateway",
					"description": "Creates a new gateway. The request must include at least one network (up to 4).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/gateways"
						}
					}
				},
				{
					"name": "List Gateways",
					"value": "List Gateways",
					"action": "List Gateways",
					"description": "Displays a list of gateways that are associated with this account. This request returns a paginated result.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/gateways"
						}
					}
				},
				{
					"name": "Delete Bridge",
					"value": "Delete Bridge",
					"action": "Delete Bridge",
					"description": "Deletes a bridge. Before you can delete a bridge, you must stop the bridge.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/bridges/{{$parameter[\"bridgeArn\"]}}"
						}
					}
				},
				{
					"name": "Describe Bridge",
					"value": "Describe Bridge",
					"action": "Describe Bridge",
					"description": "Displays the details of a bridge.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/bridges/{{$parameter[\"bridgeArn\"]}}"
						}
					}
				},
				{
					"name": "Update Bridge",
					"value": "Update Bridge",
					"action": "Update Bridge",
					"description": "Updates the bridge",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/bridges/{{$parameter[\"bridgeArn\"]}}"
						}
					}
				},
				{
					"name": "Delete Flow",
					"value": "Delete Flow",
					"action": "Delete Flow",
					"description": "Deletes a flow. Before you can delete a flow, you must stop the flow.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}"
						}
					}
				},
				{
					"name": "Describe Flow",
					"value": "Describe Flow",
					"action": "Describe Flow",
					"description": "Displays the details of a flow. The response includes the flow ARN, name, and Availability Zone, as well as details about the source, outputs, and entitlements.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}"
						}
					}
				},
				{
					"name": "Update Flow",
					"value": "Update Flow",
					"action": "Update Flow",
					"description": "Updates flow",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}"
						}
					}
				},
				{
					"name": "Delete Gateway",
					"value": "Delete Gateway",
					"action": "Delete Gateway",
					"description": "Deletes a gateway. Before you can delete a gateway, you must deregister its instances and delete its bridges.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/gateways/{{$parameter[\"gatewayArn\"]}}"
						}
					}
				},
				{
					"name": "Describe Gateway",
					"value": "Describe Gateway",
					"action": "Describe Gateway",
					"description": "Displays the details of a gateway. The response includes the gateway ARN, name, and CIDR blocks, as well as details about the networks.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/gateways/{{$parameter[\"gatewayArn\"]}}"
						}
					}
				},
				{
					"name": "Deregister Gateway Instance",
					"value": "Deregister Gateway Instance",
					"action": "Deregister Gateway Instance",
					"description": "Deregisters an instance. Before you deregister an instance, all bridges running on the instance must be stopped. If you want to deregister an instance without stopping the bridges, you must use the --force option.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/gateway-instances/{{$parameter[\"gatewayInstanceArn\"]}}"
						}
					}
				},
				{
					"name": "Describe Gateway Instance",
					"value": "Describe Gateway Instance",
					"action": "Describe Gateway Instance",
					"description": "Displays the details of an instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/gateway-instances/{{$parameter[\"gatewayInstanceArn\"]}}"
						}
					}
				},
				{
					"name": "Update Gateway Instance",
					"value": "Update Gateway Instance",
					"action": "Update Gateway Instance",
					"description": "Updates the configuration of an existing Gateway Instance.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/gateway-instances/{{$parameter[\"gatewayInstanceArn\"]}}"
						}
					}
				},
				{
					"name": "Describe Offering",
					"value": "Describe Offering",
					"action": "Describe Offering",
					"description": "Displays the details of an offering. The response includes the offering description, duration, outbound bandwidth, price, and Amazon Resource Name (ARN).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/offerings/{{$parameter[\"offeringArn\"]}}"
						}
					}
				},
				{
					"name": "Purchase Offering",
					"value": "Purchase Offering",
					"action": "Purchase Offering",
					"description": "Submits a request to purchase an offering. If you already have an active reservation, you can't purchase another offering.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/offerings/{{$parameter[\"offeringArn\"]}}"
						}
					}
				},
				{
					"name": "Describe Reservation",
					"value": "Describe Reservation",
					"action": "Describe Reservation",
					"description": "Displays the details of a reservation. The response includes the reservation name, state, start date and time, and the details of the offering that make up the rest of the reservation (such as price, duration, and outbound bandwidth).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/reservations/{{$parameter[\"reservationArn\"]}}"
						}
					}
				},
				{
					"name": "Grant Flow Entitlements",
					"value": "Grant Flow Entitlements",
					"action": "Grant Flow Entitlements",
					"description": "Grants entitlements to an existing flow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/entitlements"
						}
					}
				},
				{
					"name": "List Entitlements",
					"value": "List Entitlements",
					"action": "List Entitlements",
					"description": "Displays a list of all entitlements that have been granted to this account. This request returns 20 results per page.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/entitlements"
						}
					}
				},
				{
					"name": "List Gateway Instances",
					"value": "List Gateway Instances",
					"action": "List Gateway Instances",
					"description": "Displays a list of instances associated with the AWS account. This request returns a paginated result. You can use the filterArn property to display only the instances associated with the selected Gateway Amazon Resource Name (ARN).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/gateway-instances"
						}
					}
				},
				{
					"name": "List Offerings",
					"value": "List Offerings",
					"action": "List Offerings",
					"description": "Displays a list of all offerings that are available to this account in the current AWS Region. If you have an active reservation (which means you've purchased an offering that has already started and hasn't expired yet), your account isn't eligible for other offerings.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/offerings"
						}
					}
				},
				{
					"name": "List Reservations",
					"value": "List Reservations",
					"action": "List Reservations",
					"description": "Displays a list of all reservations that have been purchased by this account in the current AWS Region. This list includes all reservations in all states (such as active and expired).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/reservations"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "List all tags on an AWS Elemental MediaConnect resource",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are deleted as well.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Remove Bridge Output",
					"value": "Remove Bridge Output",
					"action": "Remove Bridge Output",
					"description": "Removes an output from a bridge.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/bridges/{{$parameter[\"bridgeArn\"]}}/outputs/{{$parameter[\"outputName\"]}}"
						}
					}
				},
				{
					"name": "Update Bridge Output",
					"value": "Update Bridge Output",
					"action": "Update Bridge Output",
					"description": "Updates an existing bridge output.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/bridges/{{$parameter[\"bridgeArn\"]}}/outputs/{{$parameter[\"outputName\"]}}"
						}
					}
				},
				{
					"name": "Remove Bridge Source",
					"value": "Remove Bridge Source",
					"action": "Remove Bridge Source",
					"description": "Removes a source from a bridge.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/bridges/{{$parameter[\"bridgeArn\"]}}/sources/{{$parameter[\"sourceName\"]}}"
						}
					}
				},
				{
					"name": "Update Bridge Source",
					"value": "Update Bridge Source",
					"action": "Update Bridge Source",
					"description": "Updates an existing bridge source.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/bridges/{{$parameter[\"bridgeArn\"]}}/sources/{{$parameter[\"sourceName\"]}}"
						}
					}
				},
				{
					"name": "Remove Flow Media Stream",
					"value": "Remove Flow Media Stream",
					"action": "Remove Flow Media Stream",
					"description": "Removes a media stream from a flow. This action is only available if the media stream is not associated with a source or output.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/mediaStreams/{{$parameter[\"mediaStreamName\"]}}"
						}
					}
				},
				{
					"name": "Update Flow Media Stream",
					"value": "Update Flow Media Stream",
					"action": "Update Flow Media Stream",
					"description": "Updates an existing media stream.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/mediaStreams/{{$parameter[\"mediaStreamName\"]}}"
						}
					}
				},
				{
					"name": "Remove Flow Output",
					"value": "Remove Flow Output",
					"action": "Remove Flow Output",
					"description": "Removes an output from an existing flow. This request can be made only on an output that does not have an entitlement associated with it. If the output has an entitlement, you must revoke the entitlement instead. When an entitlement is revoked from a flow, the service automatically removes the associated output.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/outputs/{{$parameter[\"outputArn\"]}}"
						}
					}
				},
				{
					"name": "Update Flow Output",
					"value": "Update Flow Output",
					"action": "Update Flow Output",
					"description": "Updates an existing flow output.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/outputs/{{$parameter[\"outputArn\"]}}"
						}
					}
				},
				{
					"name": "Remove Flow Source",
					"value": "Remove Flow Source",
					"action": "Remove Flow Source",
					"description": "Removes a source from an existing flow. This request can be made only if there is more than one source on the flow.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/source/{{$parameter[\"sourceArn\"]}}"
						}
					}
				},
				{
					"name": "Update Flow Source",
					"value": "Update Flow Source",
					"action": "Update Flow Source",
					"description": "Updates the source of a flow.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/source/{{$parameter[\"sourceArn\"]}}"
						}
					}
				},
				{
					"name": "Remove Flow Vpc Interface",
					"value": "Remove Flow Vpc Interface",
					"action": "Remove Flow Vpc Interface",
					"description": "Removes a VPC Interface from an existing flow. This request can be made only on a VPC interface that does not have a Source or Output associated with it. If the VPC interface is referenced by a Source or Output, you must first delete or update the Source or Output to no longer reference the VPC interface.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/vpcInterfaces/{{$parameter[\"vpcInterfaceName\"]}}"
						}
					}
				},
				{
					"name": "Revoke Flow Entitlement",
					"value": "Revoke Flow Entitlement",
					"action": "Revoke Flow Entitlement",
					"description": "Revokes an entitlement from a flow. Once an entitlement is revoked, the content becomes unavailable to the subscriber and the associated output is removed.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/entitlements/{{$parameter[\"entitlementArn\"]}}"
						}
					}
				},
				{
					"name": "Update Flow Entitlement",
					"value": "Update Flow Entitlement",
					"action": "Update Flow Entitlement",
					"description": "You can change an entitlement's description, subscribers, and encryption. If you change the subscribers, the service will remove the outputs that are are used by the subscribers that are removed.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/flows/{{$parameter[\"flowArn\"]}}/entitlements/{{$parameter[\"entitlementArn\"]}}"
						}
					}
				},
				{
					"name": "Start Flow",
					"value": "Start Flow",
					"action": "Start Flow",
					"description": "Starts a flow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/flows/start/{{$parameter[\"flowArn\"]}}"
						}
					}
				},
				{
					"name": "Stop Flow",
					"value": "Stop Flow",
					"action": "Stop Flow",
					"description": "Stops a flow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/flows/stop/{{$parameter[\"flowArn\"]}}"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Deletes specified tags from a resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}#tagKeys"
						}
					}
				},
				{
					"name": "Update Bridge State",
					"value": "Update Bridge State",
					"action": "Update Bridge State",
					"description": "Updates the bridge state",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/bridges/{{$parameter[\"bridgeArn\"]}}/state"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/bridges/{bridgeArn}/outputs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Bridge Outputs"
					]
				}
			}
		},
		{
			"displayName": "Bridge Arn",
			"name": "bridgeArn",
			"required": true,
			"description": "The ARN of the bridge that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Bridge Outputs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Outputs",
			"name": "outputs",
			"type": "json",
			"default": "[\n  {\n    \"NetworkOutput\": {\n      \"IpAddress\": {},\n      \"Name\": {},\n      \"NetworkName\": {},\n      \"Port\": {},\n      \"Protocol\": {},\n      \"Ttl\": {}\n    }\n  }\n]",
			"description": "The outputs that you want to add to this bridge.",
			"routing": {
				"send": {
					"property": "outputs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Bridge Outputs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Bridge Outputs"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/bridges/{bridgeArn}/sources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Bridge Sources"
					]
				}
			}
		},
		{
			"displayName": "Bridge Arn",
			"name": "bridgeArn",
			"required": true,
			"description": "The ARN of the bridge that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Bridge Sources"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sources",
			"name": "sources",
			"type": "json",
			"default": "[\n  {\n    \"FlowSource\": {\n      \"FlowArn\": {},\n      \"FlowVpcInterfaceAttachment\": {},\n      \"Name\": {}\n    },\n    \"NetworkSource\": {}\n  }\n]",
			"description": "The sources that you want to add to this bridge.",
			"routing": {
				"send": {
					"property": "sources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Bridge Sources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Bridge Sources"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/flows/{flowArn}/mediaStreams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Media Streams"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the flow.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Media Streams"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Media Streams",
			"name": "mediaStreams",
			"type": "json",
			"default": "[\n  {\n    \"Attributes\": {\n      \"Fmtp\": {},\n      \"Lang\": {}\n    },\n    \"ClockRate\": {},\n    \"Description\": {},\n    \"MediaStreamId\": {},\n    \"MediaStreamName\": {},\n    \"MediaStreamType\": {},\n    \"VideoFormat\": {}\n  }\n]",
			"description": "The media streams that you want to add to the flow.",
			"routing": {
				"send": {
					"property": "mediaStreams",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Media Streams"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Media Streams"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/flows/{flowArn}/outputs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Outputs"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that you want to add outputs to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Outputs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Outputs",
			"name": "outputs",
			"type": "json",
			"default": "[\n  {\n    \"CidrAllowList\": [\n      null\n    ],\n    \"Description\": {},\n    \"Destination\": {},\n    \"Encryption\": {},\n    \"MaxLatency\": {},\n    \"MediaStreamOutputConfigurations\": {},\n    \"MinLatency\": {},\n    \"Name\": {},\n    \"Port\": {},\n    \"Protocol\": {},\n    \"RemoteId\": {},\n    \"SenderControlPort\": {},\n    \"SmoothingLatency\": {},\n    \"StreamId\": {},\n    \"VpcInterfaceAttachment\": {}\n  }\n]",
			"description": "A list of outputs that you want to add.",
			"routing": {
				"send": {
					"property": "outputs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Outputs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Outputs"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/flows/{flowArn}/source",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Sources"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that you want to mutate.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Sources"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sources",
			"name": "sources",
			"type": "json",
			"default": "[\n  {\n    \"Decryption\": {\n      \"Algorithm\": {},\n      \"ConstantInitializationVector\": {},\n      \"DeviceId\": {},\n      \"KeyType\": {},\n      \"Region\": {},\n      \"ResourceId\": {},\n      \"RoleArn\": {},\n      \"SecretArn\": {},\n      \"Url\": {}\n    },\n    \"Description\": {},\n    \"EntitlementArn\": {},\n    \"IngestPort\": {},\n    \"MaxBitrate\": {},\n    \"MaxLatency\": {},\n    \"MaxSyncBuffer\": {},\n    \"MediaStreamSourceConfigurations\": {},\n    \"MinLatency\": {},\n    \"Name\": {},\n    \"Protocol\": {},\n    \"SenderControlPort\": {},\n    \"SenderIpAddress\": {},\n    \"SourceListenerAddress\": {},\n    \"SourceListenerPort\": {},\n    \"StreamId\": {},\n    \"VpcInterfaceName\": {},\n    \"WhitelistCidr\": {},\n    \"GatewayBridgeSource\": {}\n  }\n]",
			"description": "A list of sources that you want to add.",
			"routing": {
				"send": {
					"property": "sources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Sources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Sources"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/flows/{flowArn}/vpcInterfaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Vpc Interfaces"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that you want to mutate.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Vpc Interfaces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vpc Interfaces",
			"name": "vpcInterfaces",
			"type": "json",
			"default": "[\n  {\n    \"NetworkInterfaceType\": {},\n    \"RoleArn\": {},\n    \"SecurityGroupIds\": {},\n    \"SubnetId\": {}\n  }\n]",
			"description": "A list of VPC interfaces that you want to add.",
			"routing": {
				"send": {
					"property": "vpcInterfaces",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Vpc Interfaces"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Flow Vpc Interfaces"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/bridges",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bridge"
					]
				}
			}
		},
		{
			"displayName": "Egress Gateway Bridge",
			"name": "egressGatewayBridge",
			"type": "json",
			"default": "{}",
			"description": "Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.",
			"routing": {
				"send": {
					"property": "egressGatewayBridge",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bridge"
					]
				}
			}
		},
		{
			"displayName": "Ingress Gateway Bridge",
			"name": "ingressGatewayBridge",
			"type": "json",
			"default": "{\n  \"MaxOutputs\": {}\n}",
			"description": "Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.",
			"routing": {
				"send": {
					"property": "ingressGatewayBridge",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bridge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the bridge. This name can not be modified after the bridge is created.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bridge"
					]
				}
			}
		},
		{
			"displayName": "Outputs",
			"name": "outputs",
			"type": "json",
			"default": "[\n  {\n    \"NetworkOutput\": {\n      \"IpAddress\": {},\n      \"Name\": {},\n      \"NetworkName\": {},\n      \"Port\": {},\n      \"Protocol\": {},\n      \"Ttl\": {}\n    }\n  }\n]",
			"description": "The outputs that you want to add to this bridge.",
			"routing": {
				"send": {
					"property": "outputs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bridge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Placement Arn",
			"name": "placementArn",
			"type": "string",
			"default": "",
			"description": "The bridge placement Amazon Resource Number (ARN).",
			"routing": {
				"send": {
					"property": "placementArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bridge"
					]
				}
			}
		},
		{
			"displayName": "Source Failover Config",
			"name": "sourceFailoverConfig",
			"type": "json",
			"default": "{\n  \"RecoveryWindow\": {},\n  \"SourcePriority\": {},\n  \"State\": {}\n}",
			"description": "The settings for source failover.",
			"routing": {
				"send": {
					"property": "sourceFailoverConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bridge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sources",
			"name": "sources",
			"type": "json",
			"default": "[\n  {\n    \"FlowSource\": {\n      \"FlowArn\": {},\n      \"FlowVpcInterfaceAttachment\": {},\n      \"Name\": {}\n    },\n    \"NetworkSource\": {}\n  }\n]",
			"description": "The sources that you want to add to this bridge.",
			"routing": {
				"send": {
					"property": "sources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bridge"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bridge"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/bridges",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bridges"
					]
				}
			}
		},
		{
			"displayName": "Filter Arn",
			"name": "filterArn",
			"description": "Filter the list results to display only the bridges associated with the selected Amazon Resource Name (ARN).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filterArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bridges"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per API request. For example, you submit a ListBridges request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bridges"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that identifies which batch of results that you want to see. For example, you submit a ListBridges request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListBridges request a second time and specify the NextToken value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bridges"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bridges"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bridges"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bridges"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/flows",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Availability Zone",
			"name": "availabilityZone",
			"type": "string",
			"default": "",
			"description": "The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.",
			"routing": {
				"send": {
					"property": "availabilityZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Entitlements",
			"name": "entitlements",
			"type": "json",
			"default": "[\n  {\n    \"Description\": {},\n    \"Encryption\": {},\n    \"EntitlementStatus\": {},\n    \"Name\": {},\n    \"Subscribers\": {}\n  }\n]",
			"description": "The entitlements that you want to grant on a flow.",
			"routing": {
				"send": {
					"property": "entitlements",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Media Streams",
			"name": "mediaStreams",
			"type": "json",
			"default": "[\n  {\n    \"Attributes\": {\n      \"Fmtp\": {},\n      \"Lang\": {}\n    },\n    \"ClockRate\": {},\n    \"Description\": {},\n    \"MediaStreamId\": {},\n    \"MediaStreamName\": {},\n    \"MediaStreamType\": {},\n    \"VideoFormat\": {}\n  }\n]",
			"description": "The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.",
			"routing": {
				"send": {
					"property": "mediaStreams",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the flow.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Outputs",
			"name": "outputs",
			"type": "json",
			"default": "[\n  {\n    \"CidrAllowList\": [\n      null\n    ],\n    \"Description\": {},\n    \"Destination\": {},\n    \"Encryption\": {},\n    \"MaxLatency\": {},\n    \"MediaStreamOutputConfigurations\": {},\n    \"MinLatency\": {},\n    \"Name\": {},\n    \"Port\": {},\n    \"Protocol\": {},\n    \"RemoteId\": {},\n    \"SenderControlPort\": {},\n    \"SmoothingLatency\": {},\n    \"StreamId\": {},\n    \"VpcInterfaceAttachment\": {}\n  }\n]",
			"description": "The outputs that you want to add to this flow.",
			"routing": {
				"send": {
					"property": "outputs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "source",
			"type": "json",
			"default": "{\n  \"Decryption\": {\n    \"Algorithm\": {},\n    \"ConstantInitializationVector\": {},\n    \"DeviceId\": {},\n    \"KeyType\": {},\n    \"Region\": {},\n    \"ResourceId\": {},\n    \"RoleArn\": {},\n    \"SecretArn\": {},\n    \"Url\": {}\n  },\n  \"Description\": {},\n  \"EntitlementArn\": {},\n  \"IngestPort\": {},\n  \"MaxBitrate\": {},\n  \"MaxLatency\": {},\n  \"MaxSyncBuffer\": {},\n  \"MediaStreamSourceConfigurations\": {},\n  \"MinLatency\": {},\n  \"Name\": {},\n  \"Protocol\": {},\n  \"SenderControlPort\": {},\n  \"SenderIpAddress\": {},\n  \"SourceListenerAddress\": {},\n  \"SourceListenerPort\": {},\n  \"StreamId\": {},\n  \"VpcInterfaceName\": {},\n  \"WhitelistCidr\": {},\n  \"GatewayBridgeSource\": {}\n}",
			"description": "The settings for the source of the flow.",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Source Failover Config",
			"name": "sourceFailoverConfig",
			"type": "json",
			"default": "{\n  \"RecoveryWindow\": {},\n  \"SourcePriority\": {},\n  \"State\": {}\n}",
			"description": "The settings for source failover.",
			"routing": {
				"send": {
					"property": "sourceFailoverConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Sources",
			"name": "sources",
			"type": "json",
			"default": "[\n  {\n    \"Decryption\": {\n      \"Algorithm\": {},\n      \"ConstantInitializationVector\": {},\n      \"DeviceId\": {},\n      \"KeyType\": {},\n      \"Region\": {},\n      \"ResourceId\": {},\n      \"RoleArn\": {},\n      \"SecretArn\": {},\n      \"Url\": {}\n    },\n    \"Description\": {},\n    \"EntitlementArn\": {},\n    \"IngestPort\": {},\n    \"MaxBitrate\": {},\n    \"MaxLatency\": {},\n    \"MaxSyncBuffer\": {},\n    \"MediaStreamSourceConfigurations\": {},\n    \"MinLatency\": {},\n    \"Name\": {},\n    \"Protocol\": {},\n    \"SenderControlPort\": {},\n    \"SenderIpAddress\": {},\n    \"SourceListenerAddress\": {},\n    \"SourceListenerPort\": {},\n    \"StreamId\": {},\n    \"VpcInterfaceName\": {},\n    \"WhitelistCidr\": {},\n    \"GatewayBridgeSource\": {}\n  }\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "sources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Vpc Interfaces",
			"name": "vpcInterfaces",
			"type": "json",
			"default": "[\n  {\n    \"NetworkInterfaceType\": {},\n    \"RoleArn\": {},\n    \"SecurityGroupIds\": {},\n    \"SubnetId\": {}\n  }\n]",
			"description": "The VPC interfaces you want on the flow.",
			"routing": {
				"send": {
					"property": "vpcInterfaces",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Maintenance",
			"name": "maintenance",
			"type": "json",
			"default": "{\n  \"MaintenanceStartHour\": {}\n}",
			"description": "Create maintenance setting for a flow",
			"routing": {
				"send": {
					"property": "maintenance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/flows",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per API request. For example, you submit a ListFlows request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that identifies which batch of results that you want to see. For example, you submit a ListFlows request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListFlows request a second time and specify the NextToken value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/gateways",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Gateway"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Egress Cidr Blocks",
			"name": "egressCidrBlocks",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.",
			"routing": {
				"send": {
					"property": "egressCidrBlocks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Gateway"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the gateway. This name can not be modified after the gateway is created.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Gateway"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Networks",
			"name": "networks",
			"type": "json",
			"default": "[\n  {\n    \"Name\": {}\n  }\n]",
			"description": "The list of networks that you want to add.",
			"routing": {
				"send": {
					"property": "networks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Gateway"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Gateway"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/gateways",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per API request. For example, you submit a ListGateways request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that identifies which batch of results that you want to see. For example, you submit a ListGateways request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListGateways request a second time and specify the NextToken value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateways"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/bridges/{bridgeArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bridge"
					]
				}
			}
		},
		{
			"displayName": "Bridge Arn",
			"name": "bridgeArn",
			"required": true,
			"description": "The ARN of the bridge that you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bridge"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bridge"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/bridges/{bridgeArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Bridge"
					]
				}
			}
		},
		{
			"displayName": "Bridge Arn",
			"name": "bridgeArn",
			"required": true,
			"description": "The ARN of the bridge that you want to describe.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Bridge"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Bridge"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/bridges/{bridgeArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge"
					]
				}
			}
		},
		{
			"displayName": "Bridge Arn",
			"name": "bridgeArn",
			"required": true,
			"description": "The Amazon Resource Number (ARN) of the bridge that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge"
					]
				}
			}
		},
		{
			"displayName": "Egress Gateway Bridge",
			"name": "egressGatewayBridge",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "egressGatewayBridge",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge"
					]
				}
			}
		},
		{
			"displayName": "Ingress Gateway Bridge",
			"name": "ingressGatewayBridge",
			"type": "json",
			"default": "{\n  \"MaxOutputs\": {}\n}",
			"description": "",
			"routing": {
				"send": {
					"property": "ingressGatewayBridge",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge"
					]
				}
			}
		},
		{
			"displayName": "Source Failover Config",
			"name": "sourceFailoverConfig",
			"type": "json",
			"default": "{\n  \"RecoveryWindow\": {},\n  \"SourcePriority\": {},\n  \"State\": {}\n}",
			"description": "The settings for source failover.",
			"routing": {
				"send": {
					"property": "sourceFailoverConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/flows/{flowArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Flow"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The ARN of the flow that you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Flow"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/flows/{flowArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The ARN of the flow that you want to describe.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/flows/{flowArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"displayName": "Source Failover Config",
			"name": "sourceFailoverConfig",
			"type": "json",
			"default": "{\n  \"RecoveryWindow\": {},\n  \"SourcePriority\": {},\n  \"State\": {}\n}",
			"description": "The settings for source failover.",
			"routing": {
				"send": {
					"property": "sourceFailoverConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"displayName": "Maintenance",
			"name": "maintenance",
			"type": "json",
			"default": "{\n  \"MaintenanceScheduledDate\": {},\n  \"MaintenanceStartHour\": {}\n}",
			"description": "Update maintenance setting for a flow",
			"routing": {
				"send": {
					"property": "maintenance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/gateways/{gatewayArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Gateway"
					]
				}
			}
		},
		{
			"displayName": "Gateway Arn",
			"name": "gatewayArn",
			"required": true,
			"description": "The ARN of the gateway that you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Gateway"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Gateway"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/gateways/{gatewayArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Gateway"
					]
				}
			}
		},
		{
			"displayName": "Gateway Arn",
			"name": "gatewayArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the gateway that you want to describe.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Gateway"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Gateway"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/gateway-instances/{gatewayInstanceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Gateway Instance"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"description": "Force the deregistration of an instance. Force will deregister an instance, even if there are bridges running on it.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "force",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Gateway Instance"
					]
				}
			}
		},
		{
			"displayName": "Gateway Instance Arn",
			"name": "gatewayInstanceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the gateway that contains the instance that you want to deregister.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Gateway Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Gateway Instance"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/gateway-instances/{gatewayInstanceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Gateway Instance"
					]
				}
			}
		},
		{
			"displayName": "Gateway Instance Arn",
			"name": "gatewayInstanceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the gateway instance that you want to describe.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Gateway Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Gateway Instance"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/gateway-instances/{gatewayInstanceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Instance"
					]
				}
			}
		},
		{
			"displayName": "Gateway Instance Arn",
			"name": "gatewayInstanceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the instance that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Instance"
					]
				}
			}
		},
		{
			"displayName": "Bridge Placement",
			"name": "bridgePlacement",
			"type": "options",
			"default": "AVAILABLE",
			"description": "The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.",
			"options": [
				{
					"name": "AVAILABLE",
					"value": "AVAILABLE"
				},
				{
					"name": "LOCKED",
					"value": "LOCKED"
				}
			],
			"routing": {
				"send": {
					"property": "bridgePlacement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Instance"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/offerings/{offeringArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Offering"
					]
				}
			}
		},
		{
			"displayName": "Offering Arn",
			"name": "offeringArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the offering.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Offering"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Offering"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/offerings/{offeringArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "Offering Arn",
			"name": "offeringArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the offering.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Reservation Name",
			"name": "reservationName",
			"type": "string",
			"default": "",
			"description": "The name that you want to use for the reservation.",
			"routing": {
				"send": {
					"property": "reservationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start",
			"name": "start",
			"type": "string",
			"default": "",
			"description": "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
			"routing": {
				"send": {
					"property": "start",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/reservations/{reservationArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reservation"
					]
				}
			}
		},
		{
			"displayName": "Reservation Arn",
			"name": "reservationArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the reservation.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reservation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reservation"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/flows/{flowArn}/entitlements",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Grant Flow Entitlements"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that you want to grant entitlements on.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Grant Flow Entitlements"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entitlements",
			"name": "entitlements",
			"type": "json",
			"default": "[\n  {\n    \"Description\": {},\n    \"Encryption\": {},\n    \"EntitlementStatus\": {},\n    \"Name\": {},\n    \"Subscribers\": {}\n  }\n]",
			"description": "The list of entitlements that you want to grant.",
			"routing": {
				"send": {
					"property": "entitlements",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Grant Flow Entitlements"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Grant Flow Entitlements"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/entitlements",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entitlements"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per API request. For example, you submit a ListEntitlements request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 20 results per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entitlements"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that identifies which batch of results that you want to see. For example, you submit a ListEntitlements request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListEntitlements request a second time and specify the NextToken value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entitlements"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entitlements"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entitlements"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entitlements"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/gateway-instances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateway Instances"
					]
				}
			}
		},
		{
			"displayName": "Filter Arn",
			"name": "filterArn",
			"description": "Filter the list results to display only the instances associated with the selected Gateway Amazon Resource Name (ARN).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filterArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateway Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per API request. For example, you submit a ListInstances request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateway Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that identifies which batch of results that you want to see. For example, you submit a ListInstances request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListInstances request a second time and specify the NextToken value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateway Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateway Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateway Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Gateway Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/offerings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per API request. For example, you submit a ListOfferings request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that identifies which batch of results that you want to see. For example, you submit a ListOfferings request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListOfferings request a second time and specify the NextToken value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/reservations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per API request. For example, you submit a ListReservations request with MaxResults set at 5. Although 20 items match your request, the service returns no more than the first 5 items. (The service also returns a NextToken value that you can use to fetch the next batch of results.) The service might return fewer results than the MaxResults value. If MaxResults is not included in the request, the service defaults to pagination with a maximum of 10 results per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that identifies which batch of results that you want to see. For example, you submit a ListReservations request with MaxResults set at 5. The service returns the first batch of results (up to 5) and a NextToken value. To see the next batch of results, you can submit the ListOfferings request a second time and specify the NextToken value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "GET /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) that identifies the AWS Elemental MediaConnect resource for which to list the tags.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) that identifies the AWS Elemental MediaConnect resource to which to add tags.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/bridges/{bridgeArn}/outputs/{outputName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Bridge Output"
					]
				}
			}
		},
		{
			"displayName": "Bridge Arn",
			"name": "bridgeArn",
			"required": true,
			"description": "The ARN of the bridge that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Bridge Output"
					]
				}
			}
		},
		{
			"displayName": "Output Name",
			"name": "outputName",
			"required": true,
			"description": "The name of the bridge output that you want to remove.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Bridge Output"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Bridge Output"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/bridges/{bridgeArn}/outputs/{outputName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge Output"
					]
				}
			}
		},
		{
			"displayName": "Bridge Arn",
			"name": "bridgeArn",
			"required": true,
			"description": "The ARN of the bridge that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge Output"
					]
				}
			}
		},
		{
			"displayName": "Output Name",
			"name": "outputName",
			"required": true,
			"description": "The name of the bridge output that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge Output"
					]
				}
			}
		},
		{
			"displayName": "Network Output",
			"name": "networkOutput",
			"type": "json",
			"default": "{\n  \"NetworkName\": {},\n  \"Port\": {},\n  \"Protocol\": {},\n  \"Ttl\": {}\n}",
			"description": "Update an existing network output.",
			"routing": {
				"send": {
					"property": "networkOutput",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge Output"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge Output"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/bridges/{bridgeArn}/sources/{sourceName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Bridge Source"
					]
				}
			}
		},
		{
			"displayName": "Bridge Arn",
			"name": "bridgeArn",
			"required": true,
			"description": "The ARN of the bridge that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Bridge Source"
					]
				}
			}
		},
		{
			"displayName": "Source Name",
			"name": "sourceName",
			"required": true,
			"description": "The name of the bridge source that you want to remove.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Bridge Source"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Bridge Source"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/bridges/{bridgeArn}/sources/{sourceName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge Source"
					]
				}
			}
		},
		{
			"displayName": "Bridge Arn",
			"name": "bridgeArn",
			"required": true,
			"description": "The ARN of the bridge that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge Source"
					]
				}
			}
		},
		{
			"displayName": "Source Name",
			"name": "sourceName",
			"required": true,
			"description": "The name of the source that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge Source"
					]
				}
			}
		},
		{
			"displayName": "Flow Source",
			"name": "flowSource",
			"type": "json",
			"default": "{\n  \"FlowVpcInterfaceAttachment\": {}\n}",
			"description": "Update the flow source of the bridge.",
			"routing": {
				"send": {
					"property": "flowSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge Source"
					]
				}
			}
		},
		{
			"displayName": "Network Source",
			"name": "networkSource",
			"type": "json",
			"default": "{\n  \"NetworkName\": {},\n  \"Port\": {},\n  \"Protocol\": {}\n}",
			"description": "Update the network source of the bridge.",
			"routing": {
				"send": {
					"property": "networkSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge Source"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge Source"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/flows/{flowArn}/mediaStreams/{mediaStreamName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the flow.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "Media Stream Name",
			"name": "mediaStreamName",
			"required": true,
			"description": "The name of the media stream that you want to remove.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/flows/{flowArn}/mediaStreams/{mediaStreamName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the flow.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "Media Stream Name",
			"name": "mediaStreamName",
			"required": true,
			"description": "The name of the media stream that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "Attributes",
			"name": "attributes",
			"type": "json",
			"default": "{\n  \"Fmtp\": {\n    \"ChannelOrder\": {},\n    \"Colorimetry\": {},\n    \"ExactFramerate\": {},\n    \"Par\": {},\n    \"Range\": {},\n    \"ScanMode\": {},\n    \"Tcs\": {}\n  },\n  \"Lang\": {}\n}",
			"description": "Attributes that are related to the media stream.",
			"routing": {
				"send": {
					"property": "attributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "Clock Rate",
			"name": "clockRate",
			"type": "number",
			"default": 0,
			"description": "The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.",
			"routing": {
				"send": {
					"property": "clockRate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Description",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "Media Stream Type",
			"name": "mediaStreamType",
			"type": "options",
			"default": "video",
			"description": "The type of media stream.",
			"options": [
				{
					"name": "Video",
					"value": "video"
				},
				{
					"name": "Audio",
					"value": "audio"
				},
				{
					"name": "Ancillary Data",
					"value": "ancillary-data"
				}
			],
			"routing": {
				"send": {
					"property": "mediaStreamType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "Video Format",
			"name": "videoFormat",
			"type": "string",
			"default": "",
			"description": "The resolution of the video.",
			"routing": {
				"send": {
					"property": "videoFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Media Stream"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/flows/{flowArn}/outputs/{outputArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that you want to remove an output from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Output Arn",
			"name": "outputArn",
			"required": true,
			"description": "The ARN of the output that you want to remove.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Output"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/flows/{flowArn}/outputs/{outputArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that is associated with the output that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Output Arn",
			"name": "outputArn",
			"required": true,
			"description": "The ARN of the output that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Cidr Allow List",
			"name": "cidrAllowList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.",
			"routing": {
				"send": {
					"property": "cidrAllowList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Destination",
			"name": "destination",
			"type": "string",
			"default": "",
			"description": "The IP address where you want to send the output.",
			"routing": {
				"send": {
					"property": "destination",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Encryption",
			"name": "encryption",
			"type": "json",
			"default": "{\n  \"ConstantInitializationVector\": {},\n  \"DeviceId\": {},\n  \"KeyType\": {},\n  \"Region\": {},\n  \"ResourceId\": {},\n  \"RoleArn\": {},\n  \"SecretArn\": {},\n  \"Url\": {}\n}",
			"description": "Information about the encryption of the flow.",
			"routing": {
				"send": {
					"property": "encryption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Max Latency",
			"name": "maxLatency",
			"type": "number",
			"default": 0,
			"description": "The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.",
			"routing": {
				"send": {
					"property": "maxLatency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Media Stream Output Configurations",
			"name": "mediaStreamOutputConfigurations",
			"type": "json",
			"default": "[\n  {\n    \"DestinationConfigurations\": [\n      {\n        \"DestinationIp\": {},\n        \"DestinationPort\": {},\n        \"Interface\": {}\n      }\n    ],\n    \"EncodingName\": {},\n    \"EncodingParameters\": {},\n    \"MediaStreamName\": {}\n  }\n]",
			"description": "The media streams that are associated with the output, and the parameters for those associations.",
			"routing": {
				"send": {
					"property": "mediaStreamOutputConfigurations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Min Latency",
			"name": "minLatency",
			"type": "number",
			"default": 0,
			"description": "The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.",
			"routing": {
				"send": {
					"property": "minLatency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"type": "number",
			"default": 0,
			"description": "The port to use when content is distributed to this output.",
			"routing": {
				"send": {
					"property": "port",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Protocol",
			"name": "protocol",
			"type": "options",
			"default": "zixi-push",
			"description": "The protocol to use for the output.",
			"options": [
				{
					"name": "Zixi Push",
					"value": "zixi-push"
				},
				{
					"name": "Rtp Fec",
					"value": "rtp-fec"
				},
				{
					"name": "Rtp",
					"value": "rtp"
				},
				{
					"name": "Zixi Pull",
					"value": "zixi-pull"
				},
				{
					"name": "Rist",
					"value": "rist"
				},
				{
					"name": "St 2110 Jpegxs",
					"value": "st2110-jpegxs"
				},
				{
					"name": "Cdi",
					"value": "cdi"
				},
				{
					"name": "Srt Listener",
					"value": "srt-listener"
				},
				{
					"name": "Srt Caller",
					"value": "srt-caller"
				},
				{
					"name": "Fujitsu Qos",
					"value": "fujitsu-qos"
				},
				{
					"name": "Udp",
					"value": "udp"
				}
			],
			"routing": {
				"send": {
					"property": "protocol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Remote ID",
			"name": "remoteId",
			"type": "string",
			"default": "",
			"description": "The remote ID for the Zixi-pull stream.",
			"routing": {
				"send": {
					"property": "remoteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Sender Control Port",
			"name": "senderControlPort",
			"type": "number",
			"default": 0,
			"description": "The port that the flow uses to send outbound requests to initiate connection with the sender.",
			"routing": {
				"send": {
					"property": "senderControlPort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Sender Ip Address",
			"name": "senderIpAddress",
			"type": "string",
			"default": "",
			"description": "The IP address that the flow communicates with to initiate connection with the sender.",
			"routing": {
				"send": {
					"property": "senderIpAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Smoothing Latency",
			"name": "smoothingLatency",
			"type": "number",
			"default": 0,
			"description": "The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.",
			"routing": {
				"send": {
					"property": "smoothingLatency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Stream ID",
			"name": "streamId",
			"type": "string",
			"default": "",
			"description": "The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.",
			"routing": {
				"send": {
					"property": "streamId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Vpc Interface Attachment",
			"name": "vpcInterfaceAttachment",
			"type": "json",
			"default": "{}",
			"description": "The settings for attaching a VPC interface to an resource.",
			"routing": {
				"send": {
					"property": "vpcInterfaceAttachment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Output"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/flows/{flowArn}/source/{sourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that you want to remove a source from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Source Arn",
			"name": "sourceArn",
			"required": true,
			"description": "The ARN of the source that you want to remove.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Source"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/flows/{flowArn}/source/{sourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that is associated with the source that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Source Arn",
			"name": "sourceArn",
			"required": true,
			"description": "The ARN of the source that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Decryption",
			"name": "decryption",
			"type": "json",
			"default": "{\n  \"ConstantInitializationVector\": {},\n  \"DeviceId\": {},\n  \"KeyType\": {},\n  \"Region\": {},\n  \"ResourceId\": {},\n  \"RoleArn\": {},\n  \"SecretArn\": {},\n  \"Url\": {}\n}",
			"description": "Information about the encryption of the flow.",
			"routing": {
				"send": {
					"property": "decryption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Entitlement Arn",
			"name": "entitlementArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
			"routing": {
				"send": {
					"property": "entitlementArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Ingest Port",
			"name": "ingestPort",
			"type": "number",
			"default": 0,
			"description": "The port that the flow will be listening on for incoming content.",
			"routing": {
				"send": {
					"property": "ingestPort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Max Bitrate",
			"name": "maxBitrate",
			"type": "number",
			"default": 0,
			"description": "The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.",
			"routing": {
				"send": {
					"property": "maxBitrate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Max Latency",
			"name": "maxLatency",
			"type": "number",
			"default": 0,
			"description": "The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.",
			"routing": {
				"send": {
					"property": "maxLatency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Max Sync Buffer",
			"name": "maxSyncBuffer",
			"type": "number",
			"default": 0,
			"description": "The size of the buffer (in milliseconds) to use to sync incoming source data.",
			"routing": {
				"send": {
					"property": "maxSyncBuffer",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Media Stream Source Configurations",
			"name": "mediaStreamSourceConfigurations",
			"type": "json",
			"default": "[\n  {\n    \"InputConfigurations\": {},\n    \"MediaStreamName\": {}\n  }\n]",
			"description": "The media streams that are associated with the source, and the parameters for those associations.",
			"routing": {
				"send": {
					"property": "mediaStreamSourceConfigurations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Min Latency",
			"name": "minLatency",
			"type": "number",
			"default": 0,
			"description": "The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.",
			"routing": {
				"send": {
					"property": "minLatency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Protocol",
			"name": "protocol",
			"type": "options",
			"default": "zixi-push",
			"description": "The protocol that is used by the source.",
			"options": [
				{
					"name": "Zixi Push",
					"value": "zixi-push"
				},
				{
					"name": "Rtp Fec",
					"value": "rtp-fec"
				},
				{
					"name": "Rtp",
					"value": "rtp"
				},
				{
					"name": "Zixi Pull",
					"value": "zixi-pull"
				},
				{
					"name": "Rist",
					"value": "rist"
				},
				{
					"name": "St 2110 Jpegxs",
					"value": "st2110-jpegxs"
				},
				{
					"name": "Cdi",
					"value": "cdi"
				},
				{
					"name": "Srt Listener",
					"value": "srt-listener"
				},
				{
					"name": "Srt Caller",
					"value": "srt-caller"
				},
				{
					"name": "Fujitsu Qos",
					"value": "fujitsu-qos"
				},
				{
					"name": "Udp",
					"value": "udp"
				}
			],
			"routing": {
				"send": {
					"property": "protocol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Sender Control Port",
			"name": "senderControlPort",
			"type": "number",
			"default": 0,
			"description": "The port that the flow uses to send outbound requests to initiate connection with the sender.",
			"routing": {
				"send": {
					"property": "senderControlPort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Sender Ip Address",
			"name": "senderIpAddress",
			"type": "string",
			"default": "",
			"description": "The IP address that the flow communicates with to initiate connection with the sender.",
			"routing": {
				"send": {
					"property": "senderIpAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Source Listener Address",
			"name": "sourceListenerAddress",
			"type": "string",
			"default": "",
			"description": "Source IP or domain name for SRT-caller protocol.",
			"routing": {
				"send": {
					"property": "sourceListenerAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Source Listener Port",
			"name": "sourceListenerPort",
			"type": "number",
			"default": 0,
			"description": "Source port for SRT-caller protocol.",
			"routing": {
				"send": {
					"property": "sourceListenerPort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Stream ID",
			"name": "streamId",
			"type": "string",
			"default": "",
			"description": "The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.",
			"routing": {
				"send": {
					"property": "streamId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Vpc Interface Name",
			"name": "vpcInterfaceName",
			"type": "string",
			"default": "",
			"description": "The name of the VPC interface to use for this source.",
			"routing": {
				"send": {
					"property": "vpcInterfaceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Whitelist Cidr",
			"name": "whitelistCidr",
			"type": "string",
			"default": "",
			"description": "The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.",
			"routing": {
				"send": {
					"property": "whitelistCidr",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Gateway Bridge Source",
			"name": "gatewayBridgeSource",
			"type": "json",
			"default": "{\n  \"VpcInterfaceAttachment\": {}\n}",
			"description": "The source configuration for cloud flows receiving a stream from a bridge.",
			"routing": {
				"send": {
					"property": "gatewayBridgeSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Source"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/flows/{flowArn}/vpcInterfaces/{vpcInterfaceName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Vpc Interface"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that you want to remove a VPC interface from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Vpc Interface"
					]
				}
			}
		},
		{
			"displayName": "Vpc Interface Name",
			"name": "vpcInterfaceName",
			"required": true,
			"description": "The name of the VPC interface that you want to remove.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Vpc Interface"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Flow Vpc Interface"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/flows/{flowArn}/entitlements/{entitlementArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "Entitlement Arn",
			"name": "entitlementArn",
			"required": true,
			"description": "The ARN of the entitlement that you want to revoke.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that you want to revoke an entitlement from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/flows/{flowArn}/entitlements/{entitlementArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "Entitlement Arn",
			"name": "entitlementArn",
			"required": true,
			"description": "The ARN of the entitlement that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The flow that is associated with the entitlement that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "Encryption",
			"name": "encryption",
			"type": "json",
			"default": "{\n  \"ConstantInitializationVector\": {},\n  \"DeviceId\": {},\n  \"KeyType\": {},\n  \"Region\": {},\n  \"ResourceId\": {},\n  \"RoleArn\": {},\n  \"SecretArn\": {},\n  \"Url\": {}\n}",
			"description": "Information about the encryption of the flow.",
			"routing": {
				"send": {
					"property": "encryption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "Entitlement Status",
			"name": "entitlementStatus",
			"type": "options",
			"default": "ENABLED",
			"description": "An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.",
			"options": [
				{
					"name": "ENABLED",
					"value": "ENABLED"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				}
			],
			"routing": {
				"send": {
					"property": "entitlementStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "Subscribers",
			"name": "subscribers",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.",
			"routing": {
				"send": {
					"property": "subscribers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow Entitlement"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/flows/start/{flowArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Flow"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The ARN of the flow that you want to start.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/flows/stop/{flowArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Flow"
					]
				}
			}
		},
		{
			"displayName": "Flow Arn",
			"name": "flowArn",
			"required": true,
			"description": "The ARN of the flow that you want to stop.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Flow"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags/{resourceArn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) that identifies the AWS Elemental MediaConnect resource from which to delete tags.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "The keys of the tags to be removed.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/bridges/{bridgeArn}/state",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge State"
					]
				}
			}
		},
		{
			"displayName": "Bridge Arn",
			"name": "bridgeArn",
			"required": true,
			"description": "The ARN of the bridge that you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge State"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Desired State",
			"name": "desiredState",
			"type": "options",
			"default": "ACTIVE",
			"description": "",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "STANDBY",
					"value": "STANDBY"
				},
				{
					"name": "DELETED",
					"value": "DELETED"
				}
			],
			"routing": {
				"send": {
					"property": "desiredState",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge State"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bridge State"
					]
				}
			}
		},
];
