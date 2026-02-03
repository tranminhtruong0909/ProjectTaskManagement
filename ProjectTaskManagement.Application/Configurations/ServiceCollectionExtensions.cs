using Microsoft.Extensions.DependencyInjection;
using ProjectTaskManagement.Application.Services.Attachments;
using ProjectTaskManagement.Application.Services.Authen;
using ProjectTaskManagement.Application.Services.BoardMembers;
using ProjectTaskManagement.Application.Services.Boards;
using ProjectTaskManagement.Application.Services.Chatbot;
using ProjectTaskManagement.Application.Services.ChecklistItems;
using ProjectTaskManagement.Application.Services.CheckLists;
using ProjectTaskManagement.Application.Services.ConversationParticipants;
using ProjectTaskManagement.Application.Services.Conversations;
using ProjectTaskManagement.Application.Services.TaskAssignees;
using ProjectTaskManagement.Application.Services.TaskComments;
using ProjectTaskManagement.Application.Services.TaskItems;
using ProjectTaskManagement.Application.Services.TaskLists;
using ProjectTaskManagement.Application.Services.Users;
using ProjectTaskManagement.Application.Services.Workspaces;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Interfaces;
using ProjectTaskManagement.Infrastructure.Repositories.Token;
using ProjectTaskManagement.Infrastructure.Repositories.Users;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Configurations
{
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection AddApplicationServices(this IServiceCollection services)
        {
            services.AddScoped<IUserAppService, UserAppService>();
/*            services.AddScoped<ITokenRepository, TokenRepository>();*/
            services.AddScoped<IAuthenAppService, AuthenAppService>();
            services.AddScoped<IWorkspaceAppService, WorkspaceAppService>();
            services.AddScoped<IBoardAppService, BoardAppService> ();
            services.AddScoped<IBoardMemberAppService, BoardMemberAppService> ();
            services.AddScoped<ITaskListAppService, TaskListAppService> ();
            services.AddScoped<ITaskItemAppService, TaskItemAppService> ();
            services.AddScoped<ITaskCommentAppService, TaskCommentAppService> ();
            services.AddScoped<ITaskAssigneeAppService, TaskAssigneeAppService> ();
            services.AddScoped<ICheckListAppService, CheckListAppService> ();
            services.AddScoped<IConversationAppService, ConversationAppService>();
            services.AddScoped<IConversationParticipantAppService, ConversationParticipantAppService>();
            services.AddScoped<IChecklistItemAppService, ChecklistItemAppService>();
            services.AddScoped<IAttachmentAppService, AttachmentAppService>();
            services.AddScoped<IChatbotAppService, ChatbotAppService>();


            return services;
        }
    }
}
